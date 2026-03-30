// Gemini AI Service
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

let genAI = null;
let model = null;

function getModel() {
  if (!model) {
    if (!API_KEY) {
      throw new Error('Gemini API key is not configured. Please set VITE_GEMINI_API_KEY in your .env file.');
    }
    genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
  }
  return model;
}

export async function generateTripItinerary({ destination, days, budget, currency, interests, travelStyle }) {
  const m = getModel();

  const prompt = `You are an expert travel planner. Create a detailed ${days}-day travel itinerary for ${destination}.

Budget: ${currency}${budget}
Travel Style: ${travelStyle}
Interests: ${interests.join(', ')}

Please respond ONLY with a valid JSON object (no markdown, no code blocks) in this exact format:
{
  "destination": "${destination}",
  "summary": "A 2-3 sentence overview of the trip",
  "days": [
    {
      "day": 1,
      "title": "Day theme title",
      "activities": [
        {
          "time": "09:00 AM",
          "activity": "Activity name",
          "description": "Brief description",
          "location": "Specific place name",
          "estimatedCost": 500,
          "type": "sightseeing|food|adventure|nightlife|shopping|transport|accommodation"
        }
      ]
    }
  ],
  "budgetBreakdown": {
    "accommodation": 3000,
    "food": 2000,
    "transport": 1500,
    "activities": 2000,
    "shopping": 1000,
    "miscellaneous": 500,
    "total": 10000
  },
  "tips": ["tip1", "tip2", "tip3"],
  "bestTimeToVisit": "Month or season",
  "weatherInfo": "Expected weather during visit"
}

Make the itinerary realistic, fun, and within the ${currency}${budget} budget. Include specific restaurant names, actual tourist spots, and real hotel suggestions. Costs should be in ${currency}. Make sure the total matches or is under the budget.`;

  const result = await m.generateContent(prompt);
  const response = await result.response;
  let text = response.text();

  // Strip markdown code blocks if present
  text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

  try {
    return JSON.parse(text);
  } catch (e) {
    console.error('Failed to parse AI response:', text);
    throw new Error('Failed to parse trip itinerary. Please try again.');
  }
}

export async function chatWithAI(message, tripContext) {
  const m = getModel();

  const contextStr = tripContext
    ? `The user has a trip planned to ${tripContext.destination} for ${tripContext.days?.length || 'several'} days. `
    : '';

  const prompt = `You are TripGenius AI, a friendly and knowledgeable travel assistant. ${contextStr}

User message: ${message}

Respond helpfully and concisely. If the question is about travel, give specific actionable advice. Keep responses under 150 words. Be conversational and use emojis sparingly.`;

  const result = await m.generateContent(prompt);
  const response = await result.response;
  return response.text();
}
