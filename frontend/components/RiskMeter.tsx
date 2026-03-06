export default function RiskMeter(){

const risk = 65

return(

<div>

<div style={{marginBottom:"10px"}}>🔥 Fire Risk Index</div>

<div style={{
background:"#333",
height:"10px",
borderRadius:"10px"
}}>

<div style={{
width:`${risk}%`,
height:"10px",
background:risk>60?"red":"orange",
borderRadius:"10px"
}}/>

</div>

<p>{risk}% Risk Probability</p>

</div>

)

}