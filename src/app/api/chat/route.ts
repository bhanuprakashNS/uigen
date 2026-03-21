import type { FileNode } from "@/lib/file-system";
import { VirtualFileSystem } from "@/lib/file-system";
import { streamText, convertToModelMessages, stepCountIs } from "ai";
import { buildStrReplaceTool } from "@/lib/tools/str-replace";
import { buildFileManagerTool } from "@/lib/tools/file-manager";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { getLanguageModel } from "@/lib/provider";
import { generationPrompt } from "@/lib/prompts/generation";

export async function POST(req: Request) {
  const {
    messages,
    files,
    projectId,
  }: { messages: any[]; files: Record<string, FileNode>; projectId?: string } =
    await req.json();

  const fileSystem = new VirtualFileSystem();
  fileSystem.deserializeFromNodes(files);

  const modelMessages = await convertToModelMessages(messages);
  modelMessages.unshift({
    role: "system",
    content: generationPrompt,
    providerOptions: {
      anthropic: { cacheControl: { type: "ephemeral" } },
    },
  });

  const model = getLanguageModel();
  const isMockProvider = !process.env.ANTHROPIC_API_KEY;
  const result = streamText({
    model,
    messages: modelMessages,
    maxOutputTokens: 10_000,
    stopWhen: stepCountIs(isMockProvider ? 4 : 40),
    onError: (err: any) => {
      console.error(err);
    },
    tools: {
      str_replace_editor: buildStrReplaceTool(fileSystem),
      file_manager: buildFileManagerTool(fileSystem),
    },
    onFinish: async ({ steps, text }) => {
      if (projectId) {
        try {
          const session = await getSession();
          if (!session) return;

          const parts: any[] = [];
          for (const step of steps) {
            parts.push({ type: "step-start" });
            if (step.text) {
              parts.push({ type: "text", text: step.text });
            }
            for (const tc of step.toolCalls ?? []) {
              const tr = (step.toolResults ?? []).find(
                (r: any) => r.toolCallId === tc.toolCallId
              );
              parts.push({
                type: "dynamic-tool",
                toolCallId: tc.toolCallId,
                toolName: tc.toolName,
                state: tr ? "output-available" : "input-available",
                input: (tc as any).input ?? (tc as any).args,
                ...(tr ? { output: (tr as any).output ?? (tr as any).result } : {}),
              });
            }
          }

          const assistantMessage = {
            id: crypto.randomUUID(),
            role: "assistant" as const,
            content: text,
            parts,
          };

          const allMessages = [
            ...messages.filter((m: any) => m.role !== "system"),
            assistantMessage,
          ];

          await prisma.project.update({
            where: { id: projectId, userId: session.userId },
            data: {
              messages: JSON.stringify(allMessages),
              data: JSON.stringify(fileSystem.serialize()),
            },
          });
        } catch (error) {
          console.error("Failed to save project data:", error);
        }
      }
    },
  });

  return result.toUIMessageStreamResponse();
}

export const maxDuration = 120;
