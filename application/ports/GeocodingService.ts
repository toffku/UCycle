// application/ports/GeocodingService.ts

import { Location } from "@/domain/models/Location";

export interface GeocodingService {
  search(query: string): Promise<Location[]>;
}
