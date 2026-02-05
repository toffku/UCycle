// application/ports/GeocodingService.ts

import { Location } from "@/domain/types/Location";

export interface GeocodingService {
  search(query: string): Promise<Location[]>;
}
