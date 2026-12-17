
import { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";

function VenueMap({
  venues = [],
  location = "",
  selectedVenue,
  onSelect
}) {
 const selectedLocation = location
  .split(",")[0]
  .trim()
  .toLowerCase();

const locationAliases = {
  "dakshina kannada": "mangaluru",
  "bengaluru": "bengaluru",
};

const normalizedLocation =
  locationAliases[selectedLocation] || selectedLocation;

const locationCoordinates = {
  "ballari": [15.1394, 76.9214],
  "chitradurga": [14.2251, 76.3980],
  "bengaluru": [12.9716, 77.5946],
  "mysuru": [12.2958, 76.6394],
  "mangaluru": [12.9141, 74.8560],
  "hassan": [13.0033, 76.1004],
  "hubballi": [15.3647, 75.1240],
  "dharwad": [15.4589, 75.0078],
  "udupi": [13.3409, 74.7421],
  "shivamogga": [13.9299, 75.5681],
  "tumakuru": [13.3379, 77.1173],
  "davanagere": [14.4644, 75.9218],
  "mandya": [12.5218, 76.8951],
  "ramanagara": [12.7150, 77.2810],
  "kolar": [13.1367, 78.1292],
  "chikkaballapur": [13.4355, 77.7315],
  "chikkamagaluru": [13.3161, 75.7720],
  "kodagu": [12.3375, 75.8069],
  "madikeri": [12.4244, 75.7382],
  "chamarajanagar": [11.9231, 76.9395],
  "belagavi": [15.8497, 74.4977],
  "bagalkot": [16.1691, 75.6615],
  "vijayapura": [16.8302, 75.7100],
  "kalaburagi": [17.3297, 76.8343],
  "bidar": [17.9104, 77.5199],
  "yadgir": [16.7700, 77.1376],
  "raichur": [16.2120, 77.3439],
  "koppal": [15.3500, 76.1500],
  "gadag": [15.4167, 75.6167],
  "haveri": [14.7951, 75.3991],
  "uttara kannada": [14.7937, 74.6869],
  "karwar": [14.8136, 74.1297],
  "vijayanagara": [15.3350, 76.4600]
};

const position = locationCoordinates[normalizedLocation] || [15.1394, 76.9214];
const filteredMapVenues = venues.filter(venue => {
  const venueLocation = venue?.location
    ?.split(",")[0]
    .trim()
    .toLowerCase();

  const normalizedVenueLocation =
    locationAliases[venueLocation] || venueLocation;

  return normalizedVenueLocation === normalizedLocation;
});

  const markerRefs = useRef({});

  // Open the corresponding marker when a venue is selected
  useEffect(() => {
    if (selectedVenue) {
      markerRefs.current[selectedVenue.id]?.openPopup();
    }
  }, [selectedVenue]);

  return (
    <div style={{ margin: "25px auto", maxWidth: "1000px" }}>
      <h2>Nearby Event Venues Map</h2>

      <MapContainer
        key={selectedLocation}
        center={position}
        zoom={13}
        style={{ height: "450px", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filteredMapVenues.map((venue) => (
          venue.latitude != null &&
          venue.longitude != null && (
            <Marker
              key={venue.id}
              position={[
                venue.latitude,
                venue.longitude
              ]}
              ref={(marker) => {
                if (marker) {
                  markerRefs.current[venue.id] = marker;
                }
              }}
              eventHandlers={{
                click: () => onSelect?.(venue)
              }}
            >
              <Popup>
                <strong>{venue.name}</strong>

                <p>Capacity: {venue.capacity}</p>

                <p>
  Rent: ₹
  {venue.rent == null
    ? "Contact venue"
    : venue.rent.toLocaleString("en-IN")}
</p>

                <button onClick={() => onSelect?.(venue)}>
                  Select Hall
                </button>
              </Popup>
            </Marker>
          )
        ))}
      </MapContainer>
    </div>
  );
}

export default VenueMap;
