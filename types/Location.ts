export type Location = {
  id: string;

  name: string;
  latitude: number;
  longitude: number;

  houseNumber?: string;
  street?: string;
  postcode?: string;
  city?: string;
  country?: string;
};
