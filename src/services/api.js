const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';

export async function fetchBlogs() {
  const response = await fetch(`${BACKEND_URL}/blogs`);
  if (!response.ok) throw new Error('Failed to fetch blogs');
  return response.json();
}

export async function createBlogPost(blog) {
  const response = await fetch(`${BACKEND_URL}/blogs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(blog),
  });
  if (!response.ok) throw new Error('Failed to create blog');
  return response.json();
}

export async function saveItinerary(itinerary) {
  const response = await fetch(`${BACKEND_URL}/itineraries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itinerary),
  });
  if (!response.ok) throw new Error('Failed to save itinerary');
  return response.json();
}

export async function fetchUserItineraries(userId) {
  const response = await fetch(`${BACKEND_URL}/itineraries/${userId}`);
  if (!response.ok) throw new Error('Failed to fetch itineraries');
  return response.json();
}

export async function fetchWeather(city) {
  const response = await fetch(`${BACKEND_URL}/weather?city=${city}`);
  if (!response.ok) throw new Error('Failed to fetch weather');
  return response.json();
}
