export function formatKm(km: number | null, approx = false) {
  return km === null ? "Unknown distance" : `${approx ? "約 " : ""}${km.toFixed(1)} km`;
}

export function formatRollingStock(series: string | null, sets: string[]) {
  return [series, sets.join("+")].filter(Boolean).join("・");
}
