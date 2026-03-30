from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import google.generativeai as genai
import requests
import os
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime

load_dotenv()

app = FastAPI(title="TripGenius AI Backend")

# Configuration
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
WEATHER_API_KEY = os.getenv("WEATHER_API_KEY")
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017") # Default to local if not provided

# Initialize MongoDB
client = AsyncIOMotorClient(MONGODB_URL)
db = client.tripgenius_db

# Configure CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # More permissive for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini AI
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel("gemini-2.0-flash")
else:
    model = None

# Pydantic Models
class TripQuery(BaseModel):
    query: str

class BlogCreate(BaseModel):
    title: str
    content: str
    author: str
    image_url: Optional[str] = None
    tags: List[str] = []

class Blog(BlogCreate):
    id: str = Field(alias="_id")
    created_at: datetime = Field(default_factory=datetime.now)

class Itinerary(BaseModel):
    user_id: str
    destination: str
    plan: str
    created_at: datetime = Field(default_factory=datetime.now)

# Endpoints
@app.get("/")
def read_root():
    return {"message": "Welcome to TripGenius AI Backend API with MongoDB"}

@app.post("/plan-trip")
async def plan_trip(req: TripQuery):
    if not model:
        raise HTTPException(status_code=500, detail="Gemini API Key is missing in backend .env")
    
    try:
        # Prompt engineering for structured travel response
        prompt = f"""
        Act as an expert travel planner. 
        User Request: {req.query}
        Please provide a detailed day-by-day itinerary, estimated cost breakdown, and places to visit.
        """
        response = model.generate_content(prompt)
        return {"trip_plan": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/weather")
async def get_weather(city: str):
    if not WEATHER_API_KEY:
        raise HTTPException(status_code=500, detail="Weather API Key is missing")
    
    url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={WEATHER_API_KEY}&units=metric"
    try:
        res = requests.get(url)
        res.raise_for_status()
        return res.json()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# BLOG ENDPOINTS
@app.post("/blogs")
async def create_blog(blog: BlogCreate):
    blog_dict = blog.dict()
    blog_dict["created_at"] = datetime.now()
    result = await db.blogs.insert_one(blog_dict)
    blog_dict["_id"] = str(result.inserted_id)
    return blog_dict

@app.get("/blogs")
async def get_blogs():
    blogs = []
    cursor = db.blogs.find().sort("created_at", -1).limit(20)
    async for document in cursor:
        document["_id"] = str(document["_id"])
        blogs.append(document)
    return blogs

# ITINERARY ENDPOINTS (Save/Get User Trips)
@app.post("/itineraries")
async def save_itinerary(itinerary: Itinerary):
    itinerary_dict = itinerary.dict()
    itinerary_dict["created_at"] = datetime.now()
    result = await db.itineraries.insert_one(itinerary_dict)
    itinerary_dict["_id"] = str(result.inserted_id)
    return itinerary_dict

@app.get("/itineraries/{user_id}")
async def get_user_itineraries(user_id: str):
    itineraries = []
    cursor = db.itineraries.find({"user_id": user_id}).sort("created_at", -1)
    async for document in cursor:
        document["_id"] = str(document["_id"])
        itineraries.append(document)
    return itineraries
