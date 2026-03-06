"use client"

import {useEffect,useState} from "react"
import {getWeather} from "../services/api"

export default function WeatherPanel(){

const[data,setData]=useState<any>(null)

useEffect(()=>{

getWeather().then(setData)

},[])

if(!data) return <p>Loading weather...</p>

return(

<div>

<h2>Temperature Data</h2>

<p>Current Temp: {data.temperature} °C</p>
<p>Humidity: {data.humidity} %</p>
<p>Wind Speed: {data.wind} km/h</p>

</div>

)

}