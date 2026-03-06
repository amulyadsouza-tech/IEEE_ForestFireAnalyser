import requests

def fetch_weather():

    url="https://api.open-meteo.com/v1/forecast?latitude=20&longitude=78&current_weather=true"

    r=requests.get(url)

    data=r.json()

    weather=data["current_weather"]

    return {

        "temperature":weather["temperature"],
        "wind":weather["windspeed"],
        "humidity":50
    }