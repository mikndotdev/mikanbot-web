import { CurrentRideCard, HistoryCard, StatsCard } from "@/components/dencha/Cards";

export function Dencha() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-bold">Dencha</h1>
      <CurrentRideCard userId="me" />
      <StatsCard userId="me" />
      <HistoryCard userId="me" />
    </div>
  );
}
