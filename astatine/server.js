const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

if (!process.env.MONGO_URL) {
  console.log("MONGO_URL NOT SET")
  process.exit(1)
}

mongoose.connect(process.env.MONGO_URL)

// MODELS
const Key = mongoose.model("Key", {
  key: String,
  used: Boolean,
  type: String
})

const User = mongoose.model("User", {
  username: String,
  key: String,
  type: String
})

const Game = mongoose.model("Game", {
  name: String,
  playing: Number,
  playersServer: Number,
  thumbnail: String,
  time: Date
})

// RANDOM
function randL(n){
  const c="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  let r=""
  for(let i=0;i<n;i++) r+=c[Math.floor(Math.random()*c.length)]
  return r
}

function randN(n){
  let r=""
  for(let i=0;i<n;i++) r+=Math.floor(Math.random()*10)
  return r
}

// KEY FORMAT
function generateKey(type){
  return `AS${randN(2)}-${type==="premium"?"Premium":"Standard"}-${randL(2)}${randN(3)}${randL(3)}${randN(2)}`
}

// API

// GENERATE KEY
app.post("/generate-key", async (req,res)=>{
  const type = req.body.type || "standard"
  const key = generateKey(type)

  await Key.create({ key, used:false, type })
  res.json({ key })
})

// LOGIN
app.post("/login", async (req,res)=>{
  const { key, username } = req.body

  const k = await Key.findOne({ key })
  if(!k) return res.json({status:"invalid"})
  if(k.used) return res.json({status:"used"})

  k.used = true
  await k.save()

  const user = await User.create({
    username,
    key,
    type:k.type
  })

  res.json({status:"success", user})
})

// CHECK USER
app.post("/me", async (req,res)=>{
  const { key } = req.body
  const user = await User.findOne({ key })
  if(!user) return res.json({status:"invalid"})
  res.json({status:"success", user})
})

// GAME LOG
app.post("/game-log", async (req,res)=>{
  const { gameId, playersServer } = req.body

  const r = await fetch(`https://games.roproxy.com/v1/games?universeIds=${gameId}`)
  const data = await r.json()
  const info = data.data[0]

  const thumb = `https://thumbnails.roproxy.com/v1/games/icons?universeIds=${gameId}&size=512x512`

  await Game.create({
    name: info.name,
    playing: info.playing,
    playersServer,
    thumbnail: thumb,
    time:new Date()
  })

  res.json({ok:true})
})

// GET GAMES
app.get("/games", async (req,res)=>{
  const games = await Game.find().sort({time:-1}).limit(10)
  res.json(games)
})

app.listen(3000, ()=>console.log("Astatine backend running"))