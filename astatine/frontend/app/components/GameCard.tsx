export default function GameCard({game}:any){
  return (
    <div className="relative w-[400px] h-[200px] rounded-xl overflow-hidden border border-white/10">

      <img src={game.thumbnail} className="absolute w-full h-full object-cover opacity-70"/>

      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="absolute top-2 left-3 font-bold">
        {game.name}
      </div>

      <div className="absolute bottom-2 left-3 text-sm">
        Server: {game.playersServer}
      </div>

      <div className="absolute bottom-2 right-3 text-sm">
        Total: {game.playing}
      </div>

    </div>
  )
}