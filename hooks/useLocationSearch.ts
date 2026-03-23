import { GeocodingService } from "@/services/locationAutofillService";
import { Location } from "@/types/Location";
import { useState } from "react";

export const useLocationSearch = (service: GeocodingService) => {
  const [results, setResults] = useState<Location[]>([]);

  const search = async (query: string) => {
    if (query.length < 3) {
      setResults([]);
      return;
    }

    const places = await service.search(query);
    setResults(places);
  };

  return { results, search };
};
