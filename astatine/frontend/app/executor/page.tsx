"use client"
import { useState } from "react"
import { API } from "../../lib/api"

export default function Executor(){
  const [script,setScript] = useState("")

  const run = async ()=>{
    await fetch("https://haholnet.pythonanywhere.com",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({
        AES: script,
        noob: localStorage.getItem("name")
      })
    })

    await fetch(`${API}/log`,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({
        script,
        user: localStorage.getItem("name")
      })
    })
  }

  return (
    <div className="p-6">
      <textarea className="w-full h-40 bg-black/50" onChange={e=>setScript(e.target.value)}/>
      <button onClick={run} className="mt-3 bg-purple-500 px-4 py-2">
        Execute
      </button>
    </div>
  )
}