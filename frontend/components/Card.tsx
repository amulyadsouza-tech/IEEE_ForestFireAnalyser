export default function Card({title,children}){

return(

<div className="card">

<div className="cardHeader">
<h3>{title}</h3>
</div>

<div className="cardContent">
{children}
</div>

</div>

)

}