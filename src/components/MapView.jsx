import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useMemo } from "react";

const containerStyle = {
  width: "100%",
  height: "100%",
  borderRadius: "16px"
};

const defaultCenter = {
  lat: 22.0, 
  lng: 78.0 // Center of India
};

const famousPlaces = [
  // India
  { name: "Taj Mahal, Agra", lat: 27.1751, lng: 78.0421 },
  { name: "Gateway of India, Mumbai", lat: 18.9220, lng: 72.8347 },
  { name: "Hawa Mahal, Jaipur", lat: 26.9239, lng: 75.8267 },
  { name: "Varanasi Ghats", lat: 25.3176, lng: 83.0062 },
  { name: "Munnar, Kerala", lat: 10.0889, lng: 77.0595 },
  { name: "Pangong Lake, Ladakh", lat: 33.7595, lng: 78.6674 },
  { name: "Golden Temple, Amritsar", lat: 31.6200, lng: 74.8765 },
  { name: "Meenakshi Temple, Madurai", lat: 9.9195, lng: 78.1193 },
  // World
  { name: "Eiffel Tower, France", lat: 48.8584, lng: 2.2945 },
  { name: "Statue of Liberty, USA", lat: 40.6892, lng: -74.0445 },
  { name: "Colosseum, Italy", lat: 41.8902, lng: 12.4922 },
  { name: "Great Wall of China", lat: 40.4319, lng: 116.5704 },
  { name: "Machu Picchu, Peru", lat: -13.1631, lng: -72.5450 },
  { name: "Sydney Opera House, Australia", lat: -33.8568, lng: 151.2153 },
  { name: "Pyramids of Giza, Egypt", lat: 29.9792, lng: 31.1342 },
  { name: "Christ the Redeemer, Brazil", lat: -22.9519, lng: -43.2105 },
  { name: "Burj Khalifa, UAE", lat: 25.1972, lng: 55.2744 }
];

export default function MapView({ places, center = defaultCenter }) {
  // Use provided locations, fallback to famous Indian places if empty
  const mapCenter = useMemo(() => {
    if (places && places.length > 0 && places[0].lat && places[0].lng) {
      return { lat: places[0].lat, lng: places[0].lng };
    }
    return center;
  }, [places, center]);

  const markersToShow = (places && places.length > 0 && places[0].lat) ? places : famousPlaces;

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-800)', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '20px', textAlign: 'center' }}>
        <div>
          <h4 style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Interactive Map</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Configure VITE_GOOGLE_MAPS_API_KEY in .env to enable live maps.</p>
        </div>
      </div>
    );
  }

  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap 
        mapContainerStyle={containerStyle} 
        center={mapCenter} 
        zoom={(places && places.length > 0 && places[0].lat) ? 12 : 3}
        options={{
          styles: darkMapStyle,
          disableDefaultUI: true,
          zoomControl: true
        }}
      >
        {markersToShow?.map((place, index) => (
          place.lat && place.lng ? (
            <Marker 
              key={index} 
              position={{ lat: place.lat, lng: place.lng }} 
              title={place.name}
            />
          ) : null
        ))}
      </GoogleMap>
    </LoadScript>
  );
}

// Custom dark mode map style
const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#d59563" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#d59563" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#263c3f" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#38414e" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#212a37" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#746855" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#1f2835" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#17263c" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#515c6d" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#17263c" }],
  },
];
