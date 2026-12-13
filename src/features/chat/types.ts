export interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

export interface ConversationRequest {
  content: string;
  session_id?: string | null;
  history?: ChatMessageInput[];
}

export interface AssistantResponse {
  session_id: string;
  reply: string;
  tool_calls: string[];
}

export interface ChatMessageRead {
  id: string;
  role: string;
  content: string;
  tool_calls: string[];
  created_at: string;
}

export interface ChatSessionRead {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface ChatSessionDetail extends ChatSessionRead {
  messages: ChatMessageRead[];
}
