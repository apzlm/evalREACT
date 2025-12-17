import { Link } from "react-router";
import "./ItemCard.css"

export default function ItemCard({item}) {
    return (
        <div className="itemCard">
            <img className="itemCardImage" src={item.Poster} alt={item.Title} />
            <h3 className="itemCardTitle">{item.Title}</h3>
            <p className="itemCardContent">{item.Year}</p>
            <Link to={`/items/${item.imdbID}`}>Voir les détails</Link>
        </div>
    );
}