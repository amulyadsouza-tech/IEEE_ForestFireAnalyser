export async function getWeather(){

const res=await fetch("http://localhost:8000/weather")

return res.json()

}