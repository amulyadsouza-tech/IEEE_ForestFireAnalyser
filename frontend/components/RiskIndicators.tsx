import {Thermometer,Wind,Droplets} from "lucide-react"

export default function RiskIndicators(){

const stats=[
{icon:<Thermometer size={18}/>,label:"Temperature",value:"32°C"},
{icon:<Droplets size={18}/>,label:"Humidity",value:"41%"},
{icon:<Wind size={18}/>,label:"Wind Speed",value:"8 km/h"},
{icon:"🔥",label:"Fire Risk",value:"Moderate"}
]

return(

<div className="statGrid">

{stats.map((s,i)=>(
<div key={i} className="statCard">

<div style={{display:"flex",gap:"8px"}}>
{s.icon}
<strong>{s.label}</strong>
</div>

<div style={{marginTop:"6px"}}>
{s.value}
</div>

</div>
))}

</div>

)

}