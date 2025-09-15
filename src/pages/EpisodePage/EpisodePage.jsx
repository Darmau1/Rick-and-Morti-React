
import axios from "axios"
import { useEffect, useState } from "react"
import s from "./EpisodePage.module.css"


export default function EpisodePage() {

    const [episodes, setEpisodes] = useState([])

    useEffect(() => {
    axios.get("https://rickandmortyapi.com/api/episode").then((res) => {
        setEpisodes(res.data.results)
    })
}, [])

    return <div>
        <h1 className={`pageTitle`}>EpisodePage</h1>

        {episodes.length > 0 && (
        <div className={s.container_episode} key={episodes.id}>
            {episodes.map((episode) => (
                <ul className={s.block}> 
            <li>Episode Name:<strong> {episode.name} </strong></li>
            <li>Type: <strong>{episode.air_date}</strong></li>
            <li>Dimension:<strong> {episode.episode}</strong></li>
            <li>Residents:<strong> {episode.characters.length}</strong></li>
                </ul>
                
            ))}
        </div>
        )}
    </div>
}