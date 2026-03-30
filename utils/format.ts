import { Location } from "@/types/Location";

export const formatAddress = (loc: Location): string => {
  const parts = [
    loc.houseNumber && loc.street
      ? `${loc.houseNumber} ${loc.street}`
      : loc.street,

    loc.postcode,
    loc.city,
    loc.country,
  ];

  return parts.filter(Boolean).join(", ");
};

export const deriveSurfaceType = (
  surfaceDetails: [number, number, string][],
): string => {
  const counts: Record<string, number> = {};

  for (const [from, to, surface] of surfaceDetails) {
    const length = to - from;
    counts[surface] = (counts[surface] ?? 0) + length;
  }

  return (
    Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "unknown"
  );
};

export const formatTime = (minutes: number): string => {
  if (minutes <= 60) {
    return `${Math.round(minutes)} min`;
  } else if (minutes <= 60 * 24) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = Math.round(minutes % 60);
    return `${hours}h ${remainingMinutes}m`;
  } else {
    const days = Math.floor(minutes / (60 * 24));
    const remainingHours = Math.floor((minutes % (60 * 24)) / 60);
    const remainingMinutes = Math.round(minutes % 60);
    return `${days}d ${remainingHours}h ${remainingMinutes}m`;
  }
};

export const formatElevation = (elevation: number): string => {
  if (elevation > 1000) {
    return `${(elevation / 1000).toFixed(1)} km`;
  } else {
    return `${Math.round(elevation)} m`;
  }
};

export const formatSurfaceType = (surface: string): string => {
  switch (surface) {
    case "asphalt":
      return "Asphalt";
    case "gravel":
      return "Gravel";
    case "dirt":
      return "Dirt";
    case "paved":
      return "Paved";
    case "paving_stones":
      return "Paving Stones";
    default:
      return "Unknown";
  }
};
