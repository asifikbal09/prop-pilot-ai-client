"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { chatApi } from "./api";
import type { ConversationRequest } from "./types";

export const chatKeys = {
  all: ["chat"] as const,
  sessions: () => [...chatKeys.all, "sessions"] as const,
  session: (id: string) => [...chatKeys.all, "session", id] as const,
};

export function useChatSessions(enabled: boolean) {
  return useQuery({
    queryKey: chatKeys.sessions(),
    queryFn: chatApi.listSessions,
    enabled,
  });
}

export function useChatSession(sessionId: string | null, enabled: boolean) {
  return useQuery({
    queryKey: chatKeys.session(sessionId ?? ""),
    queryFn: () => chatApi.getSession(sessionId ?? ""),
    enabled: Boolean(sessionId) && enabled,
  });
}

export function useSendChatMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ConversationRequest) => chatApi.send(payload),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: chatKeys.sessions() });
      queryClient.invalidateQueries({
        queryKey: chatKeys.session(res.session_id),
      });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not reach PropPilot advisor");
    },
  });
}

export function useDeleteChatSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (sessionId: string) => chatApi.deleteSession(sessionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: chatKeys.sessions() });
      toast.success("Conversation removed");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Could not remove conversation");
    },
  });
}
