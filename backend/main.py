from fastapi import FastAPI
from weather_service import fetch_weather

app=FastAPI()

@app.get("/")

def home():

    return {"status":"AGNIRAKSHAK running"}

@app.get("/weather")

def weather():

    return fetch_weather()