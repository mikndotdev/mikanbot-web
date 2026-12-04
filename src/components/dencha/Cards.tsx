import { useState } from "react";
import { Link } from "react-router";
import { Spinner } from "@/components/Spinner";
import { ApiErrorNotice } from "@/components/ApiErrorNotice";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useApi } from "@/lib/api";
import { formatKm } from "@/lib/format";
import type { CurrentRide, LineInfo, TrainStatus, Trip, TripPage, TripStats } from "@/lib/types";

const statusLabels: Record<TrainStatus, string> = {
  live: "Running",
  before: "Not departed yet",
  scheduled: "Scheduled",
  alighted: "Alighted",
  finished: "Finished",
  not_running: "Not running today",
};

const unavailableLabels: Record<"no_context" | "not_found", string> = {
  no_context: "Live data isn't available for this train right now.",
  not_found: "This train couldn't be found in today's timetable.",
};

export function LineBadge({ line }: { line: LineInfo }) {
  return (
    <span className="inline-flex items-center gap-2">
      {line.logoUrl && <img src={line.logoUrl} alt="" className="size-5" />}
      <span>{line.name}</span>
    </span>
  );
}

export function CurrentRideCard({ userId }: { userId: string }) {
  const { data, error } = useApi<{ current: CurrentRide | null }>(`/v1/users/${userId}/current`, {
    refreshInterval: 30_000,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current ride</CardTitle>
      </CardHeader>
      <CardContent>
        {error ? (
          <ApiErrorNotice error={error} />
        ) : !data ? (
          <Spinner />
        ) : data.current ? (
          <CurrentRideDetails ride={data.current} />
        ) : (
          <p className="opacity-80">Not on a train right now.</p>
        )}
      </CardContent>
    </Card>
  );
}

function CurrentRideDetails({ ride }: { ride: CurrentRide }) {
  const { assignment } = ride;
  const heading = (
    <div className="flex flex-col gap-1">
      <LineBadge line={ride.line} />
      <p className="text-xl font-semibold">
        {assignment.shubetsu} {assignment.retsuban} for {assignment.ikisaki}
      </p>
    </div>
  );

  if (ride.unavailable !== undefined) {
    return (
      <div className="flex flex-col gap-2">
        {heading}
        <p className="opacity-80">{unavailableLabels[ride.unavailable]}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {heading}
      <p>
        <span className="rounded-full bg-primary px-2 py-0.5 text-sm font-semibold">
          {statusLabels[ride.status]}
        </span>{" "}
        {ride.progress.text}
      </p>
      <ol className="flex flex-col text-sm">
        {ride.stops
          .map((stop, index) => ({ stop, index }))
          .filter(({ stop }) => !stop.pass)
          .map(({ stop, index }) => (
            <li
              key={`${stop.station}-${index}`}
              className={
                index === ride.currentStopIndex
                  ? "flex justify-between rounded-md bg-primary/30 px-2 py-1 font-semibold"
                  : "flex justify-between px-2 py-1"
              }
            >
              <span>{stop.station}</span>
              <span className="tabular-nums opacity-80">
                {stop.arrival ?? ""}
                {stop.arrival && stop.departure ? " / " : ""}
                {stop.departure ?? ""}
              </span>
            </li>
          ))}
      </ol>
    </div>
  );
}

export function StatsCard({ userId }: { userId: string }) {
  const { data, error } = useApi<TripStats>(`/v1/users/${userId}/trips/stats`);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Stats</CardTitle>
      </CardHeader>
      <CardContent>
        {error ? (
          <ApiErrorNotice error={error} />
        ) : !data ? (
          <Spinner />
        ) : (
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <Stat label="Rides" value={data.trips} />
            <Stat label="Distance" value={formatKm(data.distanceKm)} />
            <Stat label="Stations" value={data.stationCount} />
            <Stat
              label="Prefectures visited"
              value={`${data.prefectures.visited.length} / ${data.prefectures.total}`}
            />
          </dl>
        )}
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="text-sm opacity-80">{label}</dt>
      <dd className="text-2xl font-bold tabular-nums">{value}</dd>
    </div>
  );
}

export function HistoryCard({ userId }: { userId: string }) {
  const [page, setPage] = useState(0);
  const { data, error } = useApi<TripPage>(`/v1/users/${userId}/trips?page=${page}`, {
    keepPreviousData: true,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ride history</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {error ? (
          <ApiErrorNotice error={error} />
        ) : !data ? (
          <Spinner />
        ) : data.trips.length === 0 ? (
          <p className="opacity-80">No rides yet.</p>
        ) : (
          <>
            <ul className="flex flex-col divide-y divide-primary/40">
              {data.trips.map((trip) => (
                <TripRow key={trip.id} trip={trip} />
              ))}
            </ul>
            {data.totalPages > 1 && (
              <div className="flex items-center justify-between">
                <Button
                  variant="secondary"
                  disabled={data.page === 0}
                  onClick={() => setPage(data.page - 1)}
                >
                  Newer
                </Button>
                <span className="text-sm">
                  Page {data.page + 1} of {data.totalPages}
                </span>
                <Button
                  variant="secondary"
                  disabled={data.page >= data.totalPages - 1}
                  onClick={() => setPage(data.page + 1)}
                >
                  Older
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

function TripRow({ trip }: { trip: Trip }) {
  return (
    <li>
      <Link
        to={`/dencha/ride/${trip.id}`}
        className="-mx-2 flex items-center gap-4 rounded-md px-2 py-3 transition-colors hover:bg-primary/20"
      >
        {trip.iconUrl && <img src={trip.iconUrl} alt="" className="size-10 object-contain" />}
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="font-semibold">
            {trip.boarding} → {trip.alighting}
          </span>
          <span className="truncate text-sm opacity-80">
            {trip.line.name} · {trip.shubetsu} {trip.retsuban}
          </span>
        </div>
        <div className="flex flex-col items-end text-sm tabular-nums">
          <span>{formatKm(trip.distanceKm, trip.distanceApprox)}</span>
          <span className="opacity-80">{trip.selectDate}</span>
        </div>
      </Link>
    </li>
  );
}
