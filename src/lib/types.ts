export interface UserProfile {
  name: string | null;
  avatarUrl: string | null;
}

export interface UserConfig {
  tripPublic: boolean;
}

export interface LineInfo {
  code: string;
  name: string;
  logoUrl: string | null;
  color?: string | null;
}

export interface PrefectureRef {
  code: number;
  name: string;
}

export interface Trip {
  id: string;
  rosenCode: string;
  retsuban: string;
  shubetsu: string;
  ikisaki: string;
  selectDate: string;
  boarding: string;
  alighting: string;
  departText: string | null;
  arriveText: string | null;
  distanceKm: number | null;
  distanceApprox: boolean;
  route: string[];
  series: string | null;
  sets: string[];
  createdAt: string;
  line: LineInfo;
  iconUrl: string | null;
  prefectures: { visited: PrefectureRef[]; passed: PrefectureRef[] };
}

export interface TripDetail extends Trip {
  map: {
    stations: {
      name: string;
      lat: number | null;
      lng: number | null;
      stopped?: boolean | null;
    }[];
    path?: [number, number][] | null;
    credit?: string | null;
  };
}

export interface TripPage {
  total: number;
  totalPages: number;
  page: number;
  trips: Trip[];
}

export interface TripStats {
  trips: number;
  distanceKm: number;
  stationCount: number;
  firstSelectDate: string | null;
  lines: { rosenCode: string; trips: number; distanceKm: number; line: LineInfo }[];
  prefectures: { total: number; visited: PrefectureRef[]; passed: PrefectureRef[] };
}

export type TrainStatus = "not_running" | "alighted" | "live" | "before" | "finished" | "scheduled";

export interface Stop {
  station: string;
  arrival: string | null;
  departure: string | null;
  track: string | null;
  pass: boolean;
}

interface Assignment {
  rosenCode: string;
  retsuban: string;
  shubetsu: string;
  ikisaki: string;
  boarding: string | null;
  destination: string | null;
}

export type CurrentRide =
  | { assignment: Assignment; line: LineInfo; unavailable: "no_context" | "not_found" }
  | {
      assignment: Assignment;
      line: LineInfo;
      unavailable?: undefined;
      updatedAt: string;
      train: {
        retsuban: string;
        shubetsu: string;
        ikisaki: string;
        shinkansen: boolean;
        series: string | null;
        iconUrl: string | null;
      };
      status: TrainStatus;
      progress: { text: string };
      currentStopIndex: number | null;
      stops: Stop[];
    };
