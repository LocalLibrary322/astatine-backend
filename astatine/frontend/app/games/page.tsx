"use client"
import { useEffect, useState } from "react"
import GameCard from "../components/GameCard"
import { API } from "../../lib/api"

export default function Games(){
  const [games,setGames] = useState([])

  useEffect(()=>{
    const fetchData = async ()=>{
      const res = await fetch(`${API}/games`)
      const data = await res.json()
      setGames(data)
    }

    fetchData()
    const i = setInterval(fetchData,30000)
    return ()=>clearInterval(i)
  },[])

  return (
    <div className="p-6 flex gap-4 flex-wrap">
      {games.map((g:any,i)=>(
        <GameCard key={i} game={g}/>
      ))}
    </div>
  )
}