export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const {
    vehicleType,
    pickupLat,
    pickupLng,
    dropoffLat,
    dropoffLng,
    departureDate,
    returnDate,
    numberOfVehicles,
  } = body;

  if (
    !vehicleType ||
    !pickupLat ||
    !pickupLng ||
    !dropoffLat ||
    !dropoffLng ||
    !departureDate ||
    !returnDate
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields",
    });
  }

  // Haversine distance in km
  const R = 6371;
  const dLat = ((dropoffLat - pickupLat) * Math.PI) / 180;
  const dLng = ((dropoffLng - pickupLng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((pickupLat * Math.PI) / 180) *
      Math.cos((dropoffLat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const straightDist = R * c;

  // Estimated road distance (roads are ~1.4x straight-line in Nigeria)
  const roadDistance = straightDist * 1.4;

  // Calculate number of days
  const departDate = new Date(departureDate);
  const retDate = new Date(returnDate);
  const days = Math.max(
    1,
    Math.ceil(
      (retDate.getTime() - departDate.getTime()) / (1000 * 60 * 60 * 24),
    ),
  );

  // Pricing tiers per vehicle type
  const pricing: Record<
    string,
    { baseFare: number; perKmRate: number; perDayRate: number }
  > = {
    "Coaster Bus": { baseFare: 120000, perKmRate: 700, perDayRate: 120000 },
    "Hiace Bus": { baseFare: 100000, perKmRate: 500, perDayRate: 100000 },
    "Danfo Bus 18 Seater": {
      baseFare: 60000,
      perKmRate: 350,
      perDayRate: 60000,
    },
    "Danfo Bus 14 Seater": {
      baseFare: 50000,
      perKmRate: 300,
      perDayRate: 50000,
    },
    "Danfo Bus 7 Seater (Korope)": {
      baseFare: 30000,
      perKmRate: 200,
      perDayRate: 30000,
    },
  };

  const tier = pricing[vehicleType] || pricing["Danfo Bus 14 Seater"];
  const vehicles = numberOfVehicles || 1;

  const distanceCost = roadDistance * tier.perKmRate;
  const additionalDaysCost = Math.max(0, days - 1) * tier.perDayRate;
  const subtotal = tier.baseFare + distanceCost + additionalDaysCost;
  const total = subtotal * vehicles;

  // Calculate fare range: -10% for min, +15% for max (accounts for route variation)
  const fareMin = Math.round((total * 0.9) / 5000) * 5000;
  const fareMax = Math.round((total * 1.15) / 5000) * 5000;

  // Keep single estimate for backwards compatibility
  const estimatedFare = Math.round(total / 5000) * 5000;

  return {
    estimatedFare,
    fareMin,
    fareMax,
    roadDistance: Math.round(roadDistance),
    days,
    vehicleType,
    numberOfVehicles: vehicles,
  };
});
