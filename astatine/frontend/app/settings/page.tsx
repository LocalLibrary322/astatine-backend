"use client"
import { useState } from "react"
import { API } from "../../lib/api"

export default function Settings(){
  const [key,setKey] = useState("")
  const [name,setName] = useState("")

  const redeem = async ()=>{
    const res = await fetch(`${API}/redeem`,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ key })
    })

    const data = await res.json()
    alert(data.status)
  }

  return (
    <div className="p-6">
      <input placeholder="Key" onChange={e=>setKey(e.target.value)} />
      <button onClick={redeem}>Redeem</button>

      <input placeholder="Whitelist Name" onChange={e=>setName(e.target.value)} />
      <button onClick={()=>localStorage.setItem("name",name)}>Save</button>
    </div>
  )
}