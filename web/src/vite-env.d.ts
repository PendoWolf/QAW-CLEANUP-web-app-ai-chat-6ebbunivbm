/// <reference types="vite/client" />

type PendoAgentEventType = "prompt" | "agent_response" | "user_reaction";

interface PendoAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

// The Pendo agent is optional: it is undefined until the Pendo install snippet loads it.
declare var pendo: { trackAgent: (eventType: PendoAgentEventType, metadata: PendoAgentMetadata) => void } | undefined;
