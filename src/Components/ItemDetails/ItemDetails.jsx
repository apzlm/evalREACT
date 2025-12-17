import { Link, useParams } from 'react-router';
import './ItemDetails.css';
import { useEffect, useState } from 'react';
import { ArrowLeft, Contact } from 'lucide-react';
import ContactForm from '../ContactForm/ContactForm';

export default function ItemDetails() {
    let params = useParams();
    const [item, setItem] = useState([]);

    useEffect(() => {
        fetch(`http://www.omdbapi.com/?apikey=c34cb4e1&i=${params.id}`)
        .then(response => response.json())
        .then(data => {
            setItem(data);
        });
    }, []);    

    return (
        <>
            <Link to="/items"><ArrowLeft /></Link>
            <div className="itemDetails">
                <h2 className="itemDetailsTitle">{item.Title}</h2>
                <img className="itemDetailsImage" src={item.Poster} alt={item.Title} />
                <p className="itemDetailsContent">{item.Plot}</p>
                <ul className="itemDetailsList">
                    <li><strong>Year:</strong> {item.Year}</li>
                    <li><strong>Genre:</strong> {item.Genre}</li>
                    <li><strong>Director:</strong> {item.Director}</li>
                    <li><strong>Actors:</strong> {item.Actors}</li>
                    <li><strong>IMDB Rating:</strong> {item.imdbRating}</li>
                </ul>
            </div>
            <ContactForm />
        </>
    )
}   