// infrastructure/geocoding/photonService.ts
import { Location } from "@/domain/models/Location";
import { GeocodingService } from "../../application/ports/GeocodingService";

export const photonService: GeocodingService = {
  async search(query: string): Promise<Location[]> {
    if (query.length < 3) return [];

    const res = await fetch(
      `${process.env.EXPO_PUBLIC_PHOTON_API_URL}?q=${encodeURIComponent(query)}`,
    );
    const data = await res.json();

    return data.features.map((feature: any) => ({
      id: feature.properties.osm_id?.toString() ?? Math.random().toString(),
      name:
        feature.properties.name ||
        feature.properties.city ||
        feature.properties.country ||
        "Unknown location",
      latitude: feature.geometry.coordinates[1],
      longitude: feature.geometry.coordinates[0],
    }));
  },
};
