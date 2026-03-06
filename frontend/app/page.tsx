"use client"

import MapWindow from "../components/MapWindow"
import WeatherPanel from "../components/WeatherPanel"
import FireStats from "../components/FireStats"
import SensorPanel from "../components/SensorPanel"

export default function Page(){

return(

<div className="dashboard">

<div className="card">
<div className="title">🛰 Forest Monitoring Satellite View</div>
<MapWindow/>
</div>

<div className="card">
<div className="title">🌦 Weather Conditions</div>
<WeatherPanel/>
</div>

<div className="card">
<div className="title"> Fire Risk Analytics</div>
<FireStats/>
</div>

<div className="card">
<div className="title"> Sensor Readings</div>
<SensorPanel/>
</div>

</div>

)

}