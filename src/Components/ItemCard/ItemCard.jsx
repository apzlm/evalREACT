import "./ItemCard.css"

export default function ItemCard({item}) {
    console.log(item);
    return (
        <div className="itemCard">
            <img className="itemCardImage" src={item.Poster} alt={item.Title} />
            <h3 className="itemCardTitle">{item.Title}</h3>
            <p className="itemCardContent">{item.Year}</p>
        </div>
    );
}