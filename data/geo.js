// City and ZIP centroids used for site coordinates and the distance facet. No map tiles, no network.
export const cities = {
  omaha: { city: 'Omaha', state: 'NE', lat: 41.2565, lng: -95.9345, zips: ['68102', '68198', '68105'] },
  chicago: { city: 'Chicago', state: 'IL', lat: 41.8781, lng: -87.6298, zips: ['60601', '60611', '60637'] },
  houston: { city: 'Houston', state: 'TX', lat: 29.7604, lng: -95.3698, zips: ['77030', '77002'] },
  boston: { city: 'Boston', state: 'MA', lat: 42.3601, lng: -71.0589, zips: ['02115', '02114'] },
  phoenix: { city: 'Phoenix', state: 'AZ', lat: 33.4484, lng: -112.074, zips: ['85004', '85054'] },
  rochester: { city: 'Rochester', state: 'MN', lat: 44.0121, lng: -92.4802, zips: ['55905', '55902'] },
  denver: { city: 'Denver', state: 'CO', lat: 39.7392, lng: -104.9903, zips: ['80202', '80045'] },
  seattle: { city: 'Seattle', state: 'WA', lat: 47.6062, lng: -122.3321, zips: ['98109', '98195'] },
  newyork: { city: 'New York', state: 'NY', lat: 40.7128, lng: -74.006, zips: ['10065', '10032', '10016'] },
  atlanta: { city: 'Atlanta', state: 'GA', lat: 33.749, lng: -84.388, zips: ['30322', '30303'] },
  minneapolis: { city: 'Minneapolis', state: 'MN', lat: 44.9778, lng: -93.265, zips: ['55455', '55415'] },
  nashville: { city: 'Nashville', state: 'TN', lat: 36.1627, lng: -86.7816, zips: ['37232', '37203'] },
  losangeles: { city: 'Los Angeles', state: 'CA', lat: 34.0522, lng: -118.2437, zips: ['90095', '90048'] },
  philadelphia: { city: 'Philadelphia', state: 'PA', lat: 39.9526, lng: -75.1652, zips: ['19104', '19107'] },
  kansascity: { city: 'Kansas City', state: 'MO', lat: 39.0997, lng: -94.5786, zips: ['64108', '66160'] },
  iowacity: { city: 'Iowa City', state: 'IA', lat: 41.6611, lng: -91.5302, zips: ['52242'] },
  miami: { city: 'Miami', state: 'FL', lat: 25.7617, lng: -80.1918, zips: ['33136', '33101'] },
  dallas: { city: 'Dallas', state: 'TX', lat: 32.7767, lng: -96.797, zips: ['75235', '75201'] },
  sanfrancisco: { city: 'San Francisco', state: 'CA', lat: 37.7749, lng: -122.4194, zips: ['94143', '94110'] },
  detroit: { city: 'Detroit', state: 'MI', lat: 42.3314, lng: -83.0458, zips: ['48201', '48226'] },
  saltlake: { city: 'Salt Lake City', state: 'UT', lat: 40.7608, lng: -111.891, zips: ['84112', '84101'] },
  pittsburgh: { city: 'Pittsburgh', state: 'PA', lat: 40.4406, lng: -79.9959, zips: ['15213', '15222'] },
  portland: { city: 'Portland', state: 'OR', lat: 45.5152, lng: -122.6784, zips: ['97239', '97201'] },
  stlouis: { city: 'St. Louis', state: 'MO', lat: 38.627, lng: -90.1994, zips: ['63110', '63101'] },
  raleigh: { city: 'Raleigh', state: 'NC', lat: 35.7796, lng: -78.6382, zips: ['27610', '27601'] },
  baltimore: { city: 'Baltimore', state: 'MD', lat: 39.2904, lng: -76.6122, zips: ['21201', '21205'] },
  washington: { city: 'Washington', state: 'DC', lat: 38.9072, lng: -77.0369, zips: ['20007', '20010'] },
  sandiego: { city: 'San Diego', state: 'CA', lat: 32.7157, lng: -117.1611, zips: ['92103', '92037'] },
  cleveland: { city: 'Cleveland', state: 'OH', lat: 41.4993, lng: -81.6944, zips: ['44106', '44113'] },
  columbus: { city: 'Columbus', state: 'OH', lat: 39.9612, lng: -82.9988, zips: ['43210', '43215'] },
  tampa: { city: 'Tampa', state: 'FL', lat: 27.9506, lng: -82.4572, zips: ['33612', '33602'] },
  albuquerque: { city: 'Albuquerque', state: 'NM', lat: 35.0844, lng: -106.6504, zips: ['87106', '87102'] },
};

export function lookupPlace(q) {
  if (!q) return null;
  const s = String(q).trim().toLowerCase();
  for (const [key, c] of Object.entries(cities)) {
    if (c.zips.includes(s)) return { key, label: `${c.city}, ${c.state} (${s})`, lat: c.lat, lng: c.lng };
    const full = `${c.city}, ${c.state}`.toLowerCase();
    if (s === c.city.toLowerCase() || s === full || s === key) return { key, label: `${c.city}, ${c.state}`, lat: c.lat, lng: c.lng };
  }
  return null;
}
