import { PhotonGeocodingService } from "../../infrastructure/geocoding/photonService";

global.fetch = jest.fn();

const service = new PhotonGeocodingService();

beforeEach(() => {
  jest.clearAllMocks();
  process.env.EXPO_PUBLIC_PHOTON_API_URL = "https://photon.test/api";
});

test("returns mapped locations from Photon response", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({
      features: [
        {
          geometry: {
            coordinates: [-4.25, 55.86],
          },
          properties: {
            osm_id: 123,
            name: "Glasgow Central",
            housenumber: "10",
            street: "Argyle Street",
            postcode: "G2 8HA",
            city: "Glasgow",
            country: "UK",
          },
        },
      ],
    }),
  });

  const results = await service.search("glasgow");

  expect(results).toHaveLength(1);

  expect(results[0]).toEqual({
    id: "123-55.86--4.25",
    name: "Glasgow Central",
    latitude: 55.86,
    longitude: -4.25,
    houseNumber: "10",
    street: "Argyle Street",
    postcode: "G2 8HA",
    city: "Glasgow",
    country: "UK",
  });
});

test("uses fallback name when name is missing", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({
      features: [
        {
          geometry: {
            coordinates: [-4.25, 55.86],
          },
          properties: {
            osm_id: 999,
            street: "Buchanan Street",
            city: "Glasgow",
          },
        },
      ],
    }),
  });

  const results = await service.search("buchanan");

  expect(results[0].name).toBe("Buchanan Street");
});

test("uses city fallback when name and street are missing", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({
      features: [
        {
          geometry: {
            coordinates: [-4.25, 55.86],
          },
          properties: {
            osm_id: 555,
            city: "Glasgow",
          },
        },
      ],
    }),
  });

  const results = await service.search("glasgow");

  expect(results[0].name).toBe("Glasgow");
});

test("uses 'Unknown location' when no name fields exist", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({
      features: [
        {
          geometry: {
            coordinates: [-4.25, 55.86],
          },
          properties: {
            osm_id: 111,
          },
        },
      ],
    }),
  });

  const results = await service.search("unknown");

  expect(results[0].name).toBe("Unknown location");
});

test("encodes query correctly in request URL", async () => {
  (fetch as jest.Mock).mockResolvedValueOnce({
    json: async () => ({ features: [] }),
  });

  await service.search("glasgow central");

  expect(fetch).toHaveBeenCalledWith(
    "https://photon.test/api?q=glasgow%20central&limit=6",
  );
});

test("propagates fetch errors", async () => {
  (fetch as jest.Mock).mockRejectedValueOnce(new Error("Network error"));

  await expect(service.search("glasgow")).rejects.toThrow("Network error");
});
