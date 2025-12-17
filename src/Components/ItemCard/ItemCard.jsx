import { Link } from "react-router";
import "./ItemCard.css"
import { Star, StarHalf } from "lucide-react";
import { useState } from "react";

export default function ItemCard({item}) {
    const [isFavorite, setIsFavorite] = useState(false);

    function Favorite() {
        setIsFavorite(!isFavorite);
        isFavorite ? localStorage.setItem('favorite', item.imdbID) : localStorage.removeItem('favorite');
    }

    return (
        <div className="itemCard">
            <img className="itemCardImage" src={item.Poster} alt={item.Title} />
            <h3 className="itemCardTitle">{item.Title}</h3>
            {isFavorite ? <Star onClick={Favorite} /> : <StarHalf onClick={Favorite} />}
            <p className="itemCardContent">{item.Year}</p>
            <Link to={`/items/${item.imdbID}`}>Voir les détails</Link>
        </div>
    );
}