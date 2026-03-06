export default function FireAlerts(){

const alerts=[
" Hotspot detected - Karnataka",
" Dry vegetation risk - MP",
" Satellite heat anomaly - Odisha"
]

return(

<div>

{alerts.map((a,i)=>(
<div key={i}
style={{
background:"#3c0d0d",
padding:"10px",
borderRadius:"6px",
marginBottom:"8px"
}}>
{a}
</div>
))}

</div>

)

}