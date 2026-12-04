import { useHandleSignInCallback } from "@logto/react";
import { useNavigate } from "react-router";
import { takeReturnTo } from "@/lib/auth";

export function Callback() {
  const navigate = useNavigate();
  const { isLoading, error } = useHandleSignInCallback(() => {
    navigate(takeReturnTo(), { replace: true });
  });

  return (
    <div className="flex min-h-svh items-center justify-center">
      {isLoading ? "Signing you in..." : error ? `Sign-in failed: ${error.message}` : null}
    </div>
  );
}
