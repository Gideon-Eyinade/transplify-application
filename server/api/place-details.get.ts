export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const placeId = (query.id as string || "").trim();

  if (!placeId) return { lat: null, lng: null, fullAddress: "" };

  const config = useRuntimeConfig(event);
  const apiKey = config.googleMapsApiKey;

  if (!apiKey) return { lat: null, lng: null, fullAddress: "" };

  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(placeId)}&fields=geometry,formatted_address&key=${apiKey}`;
    const data = await $fetch<any>(url);

    if (data.status !== "OK") {
      console.error("Place Details error:", data.status, data.error_message);
      return { lat: null, lng: null, fullAddress: "" };
    }

    const location = data.result?.geometry?.location;
    return {
      lat: location?.lat ?? null,
      lng: location?.lng ?? null,
      fullAddress: data.result?.formatted_address || "",
    };
  } catch (error: any) {
    console.error("Place details error:", error.message);
    return { lat: null, lng: null, fullAddress: "" };
  }
});
