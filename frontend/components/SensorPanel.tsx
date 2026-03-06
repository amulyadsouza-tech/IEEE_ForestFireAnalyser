"use client"

export default function SensorPanel(){

const sensors = [
{name:"Temperature", value:"34°C"},
{name:"Humidity", value:"21%"},
{name:"Smoke", value:"Detected"},
{name:"Wind Speed", value:"12 km/h"}
]

return(

<div className="sensor-grid">

{sensors.map((s,i)=>(
<div key={i} className="sensor">
<div>{s.name}</div>
<span>{s.value}</span>
</div>
))}

<div className="alert">
⚠ High Fire Probability Detected
</div>

</div>

)

}