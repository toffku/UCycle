import { Location } from "@/types/Location";

export interface GeocodingService {
  search(query: string): Promise<Location[]>;
}
