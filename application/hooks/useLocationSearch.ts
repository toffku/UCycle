import { Location } from "@/domain/models/Location";
import { useState } from "react";
import { GeocodingService } from "../ports/GeocodingService";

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
