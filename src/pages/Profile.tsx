import { useParams } from "react-router";
import { ApiErrorNotice } from "@/components/ApiErrorNotice";
import { Spinner } from "@/components/Spinner";
import { CurrentRideCard, HistoryCard, StatsCard } from "@/components/dencha/Cards";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useApi } from "@/lib/api";
import type { TripStats } from "@/lib/types";

export function Profile() {
  const { logtoId = "" } = useParams();
  const userId = encodeURIComponent(logtoId);
  const { data, error } = useApi<TripStats>(`/v1/users/${userId}/trips/stats`);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-bold">Dencha profile</h1>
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
