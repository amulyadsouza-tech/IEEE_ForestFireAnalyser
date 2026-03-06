import requests

def get_fire_data():

    url="https://firms.modaps.eosdis.nasa.gov/api/area/csv"

    r=requests.get(url)

    return r.text