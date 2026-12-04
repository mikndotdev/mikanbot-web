import { lazy, Suspense } from "react";
import { useParams } from "react-router";
import { Spinner } from "@/components/Spinner";
import { ApiErrorNotice } from "@/components/ApiErrorNotice";
import { LineBadge } from "@/components/dencha/Cards";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useApi } from "@/lib/api";
import { formatKm, formatRollingStock } from "@/lib/format";
import type { PrefectureRef, TripDetail } from "@/lib/types";

const RideMap = lazy(() => import("@/components/dencha/RideMap"));

export function Ride() {
  const { tripId = "" } = useParams();
  const { data: trip, error } = useApi<TripDetail>(`/v1/trips/${encodeURIComponent(tripId)}`);

  if (error?.code === "trip_not_found") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Ride not available</CardTitle>
          <CardDescription>This ride is private or doesn't exist.</CardDescription>
        </CardHeader>
      </Card>
    );
  }
  if (error) return <ApiErrorNotice error={error} />;
  if (!trip) return <Spinner />;

  const rollingStock = formatRollingStock(trip.series, trip.sets);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        {trip.iconUrl && <img src={trip.iconUrl} alt="" className="size-16 object-contain" />}
        <div className="flex flex-col gap-1">
          <LineBadge line={trip.line} />
          <h1 className="text-3xl font-bold">
            {trip.shubetsu} {trip.retsuban} for {trip.ikisaki}
          </h1>
          <p className="opacity-80">{trip.selectDate}</p>
        </div>
      </div>

      <Card>
        <CardContent className="grid gap-6 pt-6 md:grid-cols-3">
          <Endpoint label="Boarded" station={trip.boarding} time={trip.departText} />
          <Endpoint label="Alighted" station={trip.alighting} time={trip.arriveText} />
          <div className="flex flex-col gap-1">
            <span className="text-sm opacity-80">Distance</span>
            <span className="text-2xl font-bold tabular-nums">
              {formatKm(trip.distanceKm, trip.distanceApprox)}
            </span>
          </div>
          {rollingStock && (
            <div className="flex flex-col gap-1 md:col-span-3">
              <span className="text-sm opacity-80">Rolling stock</span>
              <span className="font-semibold">{rollingStock}</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <Suspense fallback={<Spinner className="my-0 h-96" />}>
            <RideMap map={trip.map} boarding={trip.boarding} alighting={trip.alighting} />
          </Suspense>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Prefectures</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <PrefectureList label="Visited" prefectures={trip.prefectures.visited} highlight />
          <PrefectureList label="Passed through" prefectures={trip.prefectures.passed} />
        </CardContent>
      </Card>
    </div>
  );
}

function Endpoint({
  label,
  station,
  time,
}: {
  label: string;
  station: string;
  time: string | null;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm opacity-80">{label}</span>
      <span className="text-2xl font-bold">{station}</span>
      {time && <span className="tabular-nums">{time}</span>}
    </div>
  );
}

function PrefectureList({
  label,
  prefectures,
  highlight = false,
}: {
  label: string;
  prefectures: PrefectureRef[];
  highlight?: boolean;
}) {
  if (prefectures.length === 0) return null;
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm opacity-80">{label}</span>
      <ul className="flex flex-wrap gap-2">
        {prefectures.map((prefecture) => (
          <li
            key={prefecture.code}
            className={
              highlight
                ? "rounded-full bg-primary px-3 py-1 text-sm font-semibold"
                : "rounded-full border px-3 py-1 text-sm"
            }
          >
            {prefecture.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
