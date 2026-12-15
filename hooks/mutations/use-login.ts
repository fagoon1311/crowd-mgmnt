
"use client";

import { useMutation } from "@tanstack/react-query";

import { loginUser } from "@/services/auth.service";
import { saveToken } from "@/lib/auth";
import type { LoginRequest } from "@/types/api.types";

export function useLogin() {
  return useMutation({
    mutationFn: (payload: LoginRequest) => loginUser(payload),

    onSuccess: (data) => {
      saveToken(data.token);
    },
  });
}
