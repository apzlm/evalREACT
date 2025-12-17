import { useEffect, useState } from 'react';
import './ItemList.css';
import ItemCard from '../ItemCard/ItemCard';

export default function ItemList() {
    const [items, setItems] = useState([]); 

    useEffect(() => {
        fetch(`http://www.omdbapi.com/?apikey=c34cb4e1&s=batman`)
        .then(response => response.json())
        .then(data => {
            setItems(data.Search);
        });
    }, []);

    return (
        <>
            {items && items.map((item, index) => (
                <ItemCard key={index} item={item} />
            ))}
        </>
    );
}