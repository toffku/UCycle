import { Location } from "@/domain/models/Location";
import { GeocodingService } from "../../application/ports/GeocodingService";

export class PhotonGeocodingService implements GeocodingService {
  async search(query: string): Promise<Location[]> {
    const res = await fetch(
      `${process.env.EXPO_PUBLIC_PHOTON_API_URL}?q=${encodeURIComponent(query)}&limit=6`,
    );

    const data = await res.json();

    return data.features.map((f: any) => {
      const p = f.properties;

      return {
        id: `${p.osm_id}-${f.geometry.coordinates[1]}-${f.geometry.coordinates[0]}`,
        name: p.name || p.street || p.city || "Unknown location",

        latitude: f.geometry.coordinates[1],
        longitude: f.geometry.coordinates[0],

        houseNumber: p.housenumber,
        street: p.street,
        postcode: p.postcode,
        city: p.city || p.town || p.village,
        country: p.country,
      };
    });
  }
}
