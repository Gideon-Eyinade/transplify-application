export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const searchText = ((query.q as string) || "").trim();

  if (!searchText || searchText.length < 2) return [];

  const config = useRuntimeConfig(event);
  const apiKey = config.googleMapsApiKey;

  if (!apiKey) {
    console.error("Google Maps API key not configured");
    return [];
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(searchText)}&key=${apiKey}&components=country:ng&language=en&types=geocode`;
    const data = await $fetch<{
      status: string;
      error_message?: string;
      predictions: Array<{
        place_id: string;
        description: string;
        structured_formatting?: { main_text: string; secondary_text: string };
      }>;
    }>(url);

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      console.error(
        "Places Autocomplete error:",
        data.status,
        data.error_message,
      );
      return [];
    }

    return (data.predictions || []).slice(0, 8).map((prediction) => ({
      place_id: prediction.place_id,
      primaryText:
        prediction.structured_formatting?.main_text || prediction.description,
      secondaryText: prediction.structured_formatting?.secondary_text || "",
      fullAddress: prediction.description,
      lat: null,
      lng: null,
    }));
  } catch (error: any) {
    return [];
  }
});
