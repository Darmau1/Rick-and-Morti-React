
import axios from "axios"
import { useEffect, useState } from "react"
import s from "./LocationPage.module.css"


export default function LocationPage() {

    const [locations, setLocations] = useState([])

    useEffect(() => {
    axios.get("https://rickandmortyapi.com/api/location").then((res) => {
        setLocations(res.data.results)
    })
}, [])

    return <div>
        <h1 className={`pageTitle`}>LocationPage</h1>

        {locations.length > 0 && (
        <div className={s.container_location} key={location.id}>
            {locations.map((location) => (
                <ul className={s.block}> 
            <li>Location Name:<strong> {location.name}</strong></li>
            <li>Type: <strong>{location.type}</strong></li>
            <li>Dimension:<strong>{location.dimension}</strong> </li>
            <li>Residents:<strong> {location.residents.length}</strong></li>
                </ul>
            ))}
        </div>
        )}
    </div>
}