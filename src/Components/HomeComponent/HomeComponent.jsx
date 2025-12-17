import { Link, Outlet } from "react-router";
import "./HomeComponent.css";

export default function HomeComponent() {
    let favoris = localStorage.getItem('favorite');
    return (
        <>
            <h1>Bienvenue</h1>
            <Link to="/items">Voir les items</Link>
            <h2>Vos favoris :</h2>
            {favoris ? <Link to={`/items/${favoris}`}>Voir le favori</Link> : <p>Vous n'avez pas de favoris pour le moment.</p>}
            <Outlet />
        </>
    )
}