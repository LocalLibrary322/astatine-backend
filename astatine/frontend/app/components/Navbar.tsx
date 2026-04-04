"use client"
import Link from "next/link"

export default function Navbar(){
  const links = ["Home","Games","Executor","Settings"]

  return (
    <div className="flex gap-6 p-4 bg-black/40 backdrop-blur-xl border-b border-white/10">
      {links.map(x=>(
        <Link key={x} href={`/${x.toLowerCase()}`} className="text-white hover:text-purple-400">
          {x}
        </Link>
      ))}
    </div>
  )
}