function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const rLat1 = toRadians(lat1);
  const rLat2 = toRadians(lat2);

  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(rLat1) * Math.cos(rLat2) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}

function findClosestLocation(origin, locations) {
  if (!locations || locations.length === 0) {
    return null;
  }

  let closest = null;
  let minDistance = Infinity;

  locations.forEach(location => {
    const distance = calculateDistance(
      origin.latitude || origin.lat,
      origin.longitude || origin.lng || origin.lon,
      location.latitude || location.lat,
      location.longitude || location.lng || location.lon
    );

    if (distance < minDistance) {
      minDistance = distance;
      closest = {
        ...location,
        distance: Math.round(distance * 100) / 100
      };
    }
  });

  return closest;
}

function sortLocationsByDistance(origin, locations) {
  return locations.map(location => ({
    ...location,
    distance: Math.round(calculateDistance(
      origin.latitude || origin.lat,
      origin.longitude || origin.lng || origin.lon,
      location.latitude || location.lat,
      location.longitude || location.lng || location.lon
    ) * 100) / 100
  })).sort((a, b) => a.distance - b.distance);
}

function findLocationsWithinRadius(origin, locations, radius = 50, limit = 10) {
  const locationsWithDistance = locations.map(location => ({
    ...location,
    distance: Math.round(calculateDistance(
      origin.latitude || origin.lat,
      origin.longitude || origin.lng || origin.lon,
      location.latitude || location.lat,
      location.longitude || location.lng || location.lon
    ) * 100) / 100
  })).filter(location => location.distance <= radius);

  return locationsWithDistance
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit);
}

function calculateRouteDistance(waypoints) {
  if (!waypoints || waypoints.length < 2) {
    return 0;
  }

  let totalDistance = 0;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const current = waypoints[i];
    const next = waypoints[i + 1];

    totalDistance += calculateDistance(
      current.latitude || current.lat,
      current.longitude || current.lng || current.lon,
      next.latitude || next.lat,
      next.longitude || next.lng || next.lon
    );
  }

  return Math.round(totalDistance * 100) / 100;
}

function getBearing(lat1, lon1, lat2, lon2) {
  const dLon = toRadians(lon2 - lon1);
  const rLat1 = toRadians(lat1);
  const rLat2 = toRadians(lat2);

  const y = Math.sin(dLon) * Math.cos(rLat2);
  const x = Math.cos(rLat1) * Math.sin(rLat2) -
    Math.sin(rLat1) * Math.cos(rLat2) * Math.cos(dLon);

  const bearing = Math.atan2(y, x);

  return (bearing * 180 / Math.PI + 360) % 360;
}

export {
  calculateDistance,
  findClosestLocation,
  sortLocationsByDistance,
  findLocationsWithinRadius,
  calculateRouteDistance,
  getBearing,
  toRadians
};