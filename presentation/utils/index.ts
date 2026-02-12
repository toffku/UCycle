import { Location } from "@/domain/types/Location";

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
