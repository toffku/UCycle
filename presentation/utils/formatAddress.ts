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
