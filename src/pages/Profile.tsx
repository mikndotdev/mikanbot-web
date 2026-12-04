import { UserRound } from "lucide-react";
import { useParams } from "react-router";
import { ApiErrorNotice } from "@/components/ApiErrorNotice";
import { Spinner } from "@/components/Spinner";
import { CurrentRideCard, HistoryCard, StatsCard } from "@/components/dencha/Cards";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useApi } from "@/lib/api";
import type { TripStats, UserProfile } from "@/lib/types";

export function Profile() {
  const { logtoId = "" } = useParams();
  const userId = encodeURIComponent(logtoId);
  const { data, error } = useApi<TripStats>(`/v1/users/${userId}/trips/stats`);
  const { data: profile } = useApi<UserProfile>(`/v1/users/${userId}/profile`);

  return (
    <div className="flex flex-col gap-6">
      {profile ? (
        <header className="flex items-center gap-4">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt=""
              className="size-16 rounded-full object-cover ring-2 ring-primary"
            />
          ) : (
            <span className="grid size-16 place-items-center rounded-full bg-card ring-2 ring-primary">
              <UserRound className="size-8" />
            </span>
          )}
          <div className="min-w-0">
            <p className="text-sm opacity-80">Dencha profile</p>
            <h1 className="truncate text-4xl font-bold">{profile.name ?? "Unnamed rider"}</h1>
          </div>
        </header>
      ) : (
        <h1 className="text-4xl font-bold">Dencha profile</h1>
      )}
      {error?.code === "user_not_found" ? (
        <Card>
          <CardHeader>
            <CardTitle>Profile not available</CardTitle>
            <CardDescription>This profile is private or doesn't exist.</CardDescription>
          </CardHeader>
        </Card>
      ) : error ? (
        <ApiErrorNotice error={error} />
      ) : !data ? (
        <Spinner />
      ) : (
        <>
          <CurrentRideCard userId={userId} />
          <StatsCard userId={userId} />
          <HistoryCard userId={userId} />
        </>
      )}
    </div>
  );
}
