import { apiClient } from "@/lib/api/client";
import type {
  AssistantResponse,
  ChatSessionDetail,
  ChatSessionRead,
  ConversationRequest,
} from "./types";

export const chatApi = {
  send: (payload: ConversationRequest) =>
    apiClient.post<AssistantResponse>("/chat", payload),

  listSessions: () => apiClient.get<ChatSessionRead[]>("/chat/sessions"),

  getSession: (sessionId: string) =>
    apiClient.get<ChatSessionDetail>(
      `/chat/sessions/${encodeURIComponent(sessionId)}`,
    ),

  deleteSession: (sessionId: string) =>
    apiClient.delete<void>(`/chat/sessions/${encodeURIComponent(sessionId)}`),
};
