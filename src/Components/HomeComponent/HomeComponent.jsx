import { Link, Outlet } from "react-router";
import "./HomeComponent.css";

export default function HomeComponent() {
    return (
        <>
            <h1>Bienvenue</h1>
            <Link to="/items">Voir les items</Link>
            <Outlet />
        </>
    )
}