
import { karnatakaVenues } from "./KarnatakaVenues";


const existingVenues = [
  {
    id: 1,
    name: "JK Convention Hall",
    location: "Chitradurga",
    address: "Besthar D, Ningappa Layout, 2nd Main Road, near One More Cup, Tumkur Road, Chitradurga 577501",
    distance: null,
    capacity: 500,
    rent: 25000,
    available: true,
    latitude: null,
    longitude: null
  },
  {
    id: 2,
    name: "Nanda Convention Hall",
    location: "Chitradurga",
    address: "Chitradurga, Karnataka, India",
    distance: null,
    capacity: 500,
    rent: 30000,
    available: true,
    latitude: null,
    longitude: null
  },
  {
    id: 3,
    name: "Innovative Celebrations Function Hall",
    location: "Chitradurga",
    address: "DVG Road, near JMIT Circle, Adarsha Nagar, Chitradurga 577502",
    distance: null,
    capacity: 100,
    rent: 20000,
    available: true,
    latitude: null,
    longitude: null
  },

{
  id: 4,
  name: "Sneha Sapthapadi Convention Hall",
  location: "Chitradurga",
  address: "Holalkere, Chitradurga, Karnataka 577526",
  distance: null,
  capacity: 1000,
  rent: 140000,
  available: true,
  latitude: null,
  longitude: null
},
{
  id: 5,
  name: "Ojas Hotel Banquet Hall",
  location: "Chitradurga",
  address: "AH 48, Adarsha Nagar, Chitradurga, Karnataka 577502",
  distance: null,
  capacity: 300,
  rent: 20000,
  available: true,
  latitude: null,
  longitude: null
},


{
  id: 6,
  name: "Nandagokula Convention Centre",
  location: "Hassan",
  address: "Plot No. 210 A, B & C, H.N. Pura Road, KIADB Industrial Area, Hassan 573201",
  distance: null,
  capacity: 750,
  rent: 255000,
  available: true,
  latitude: 12.959941088918235,
  longitude: 76.12658432528902
},
{
  id: 7,
  name: "Jnanakshi Convention Hall",
  location: "Hassan",
  address: "Krishnaraja Pura, Hassan 573201",
  distance: 1.6,
  capacity: null,
  rent: null,
  available: true,
  latitude: 13.002470938744812,
  longitude:  76.11070031787159
},
{
  id: 8,
  name: "Taj Convention Centre",
  location: "Hassan",
  address: "Habeebiya Layout, opposite APMC Yard, Dr Abdul Kalam Road, Hassan 573201",
  distance: null,
  capacity: null,
  rent: 70000,
  available: true,
  latitude: 12.998463877459095,
  longitude: 76.08932749274396
},
{
  id: 9,
  name: "MK Convention Centre",
  location: "Hassan",
  address: "Bangalore-Mangalore Road, Thanniruhalla, Hassan 573217",
  distance: null,
  capacity: 500,
  rent: 75000,
  available: true,
  latitude: 12.995741880804427,
  longitude: 76.07886144856225
},
{
  id: 10,
  name: "Pavanaputra Convention Banquet Hall",
  location: "Hassan",
  address: "Mysore Road, near Essar Petrol Bunk, Hassan 573201",
  distance: null,
  capacity: 525,
  rent: 80000,
  available: true,
  latitude: 12.972346220084011,
  longitude: 76.12242306205327
}



];

export const venues = [...existingVenues, ...karnatakaVenues];
function calculateDistance(lat1, lon1, lat2, lon2) {
  const toRadians = (value) => (value * Math.PI) / 180;

  const earthRadius = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Number((earthRadius * c).toFixed(2));
}
function VenueList({
  guests = 500,
  budget = 300000,
  distance = 10,
  location = "",
  selectedVenue,
  onSelect
}) {
 const selectedLocation = location
  .split(",")[0]
  .trim()
  .toLowerCase();
const locationAliases = {
  bengaluru: "bengaluru urban",
  "dakshina kannada": "mangaluru"
};

const normalizedLocation =
  locationAliases[selectedLocation] || selectedLocation;
  const locationCoordinates = {
  ballari: { latitude: 15.1394, longitude: 76.9214 },
  mangaluru: { latitude: 12.9141, longitude: 74.8560 },
  "bengaluru urban": { latitude: 12.9716, longitude: 77.5946 },
  mysuru: { latitude: 12.2958, longitude: 76.6394 }
};

const selectedCoordinates = locationCoordinates[normalizedLocation];

const venuesWithDistance = venues.map((venue) => {
  if (
    selectedCoordinates &&
    venue?.latitude != null &&
    venue?.longitude != null &&
    venue?.location?.toLowerCase() === normalizedLocation
  ) {
    return {
      ...venue,
      calculatedDistance: calculateDistance(
        selectedCoordinates.latitude,
        selectedCoordinates.longitude,
        venue.latitude,
        venue.longitude
      )
    };
  }

  return {
    ...venue,
    calculatedDistance: null
  };
});


const filteredVenues = venuesWithDistance.filter(
  venue =>
    venue?.location?.toLowerCase() === normalizedLocation &&
    (venue?.calculatedDistance == null ||
      venue.calculatedDistance <= Number(distance)) &&
    (venue?.capacity == null || venue.capacity >= Number(guests)) &&
    (venue?.rent == null || venue.rent <= Number(budget)) &&
    venue?.available === true
);

const sortedVenues = [...filteredVenues].sort((a, b) => {
  if (a.calculatedDistance == null) return 1;
  if (b.calculatedDistance == null) return -1;

  return a.calculatedDistance - b.calculatedDistance;
});


  return (
    <section className="venues">
      <h2>Nearby Convention Halls</h2>

      <p>
        Halls within {distance} km for {guests} guests
      </p>

      {sortedVenues.length === 0 ? (
        <p>
          No suitable halls found.
          Try increasing your distance.
        </p>
      ) : (
        <div className="venue-grid">
          {sortedVenues.map(venue => (
            <div className="venue-card" key={venue.id}>
              <h3>{venue.name}</h3>

              <p>📍 {venue.location}</p>
              <p>
  Distance: {venue.calculatedDistance == null
  ? "Not calculated"
  : `${venue.calculatedDistance} km`}
</p>
              <p>
  Capacity: {venue.capacityRange
  ? venue.capacityRange
  : venue.capacity != null
    ? `${venue.capacity} people`
    : "Not confirmed"}
</p>
              <p>
  Rent: {venue.rent == null
    ? "Contact venue"
    : `₹${venue.rent.toLocaleString("en-IN")}`}
</p>

              <button
                type="button"
                onClick={() => onSelect(venue)}
              >
                {selectedVenue?.id === venue.id
                  ? "Selected"
                  : "Select Hall"}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default VenueList;
