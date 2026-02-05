export type Location = {
  id: string;

  name: string; // Short label (POI or street)
  latitude: number;
  longitude: number;

  houseNumber?: string;
  street?: string;
  postcode?: string;
  city?: string;
  country?: string;
};
