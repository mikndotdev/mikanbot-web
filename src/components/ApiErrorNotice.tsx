import type { ApiError } from "@/lib/api";

const messages: Record<string, string> = {
  discord_not_linked:
    "Your MikanDev account has no Discord account linked. Link one in the Account Center to use MikanBot features.",
  identity_unavailable: "We couldn't reach the account service. Try again in a moment.",
  unauthorized: "Your session has expired. Sign in again.",
  invalid_token: "Your session has expired. Sign in again.",
  network_error: "Couldn't reach the MikanBot API.",
  user_not_found: "This profile is private or doesn't exist.",
  trip_not_found: "This ride is private or doesn't exist.",
};

export function ApiErrorNotice({ error }: { error: ApiError }) {
  return (
    <p className="rounded-md border border-destructive bg-destructive/10 p-4 text-sm">
      {messages[error.code] ?? `Something went wrong (${error.code}).`}
    </p>
  );
}
