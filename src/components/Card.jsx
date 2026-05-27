import './Card.css'

function Card ({card}) {
return (
    <div className="card">
     <img src={card.path_img} alt={card.name} />

     <div className="card-content">
        <h3>{card.name}</h3>
        <p>{card.occupation}</p>
     </div>
    </div>
)
}

export default Card