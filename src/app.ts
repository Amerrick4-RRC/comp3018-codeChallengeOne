import express, { Express } from "express";
import { addNewPlayer, calculateRating, getAllPlayers, getPlayerById } from "./services/playerServices";
import { HealthCheckResponse } from "./services/healthCheck";


// Initialize Express application
const app: Express = express();

// Add new player route
app.get("/api/v1/newPlayer/:name", (req, res) => {
    let name = String(req.params.name);
    if (!name) {
        res.status(400).send("Missing Name for player addition.")
    }
    res.send(addNewPlayer(name))
})

// Check player listing route
app.get("/api/v.players", (req, res) =>{
    let playerList = getAllPlayers()
    let playerCount = playerList.length +1

    res.send(`${playerList} Current player count ${playerCount}`)
})

// Check players listing for specific player id
app.get("/api/v1/players/:id", (req, res) =>{
    const playerId = Number(req.params.id)
    const player = getPlayerById(playerId)
    if (!player) {
        res.status(400).send("Player not found.");
    }
    res.json(player)
})

// Check player rating route
app.get("./api/v1/:id/rating", (req, res) => {
    const playerId = Number(req.params.id)
    const player = getPlayerById(playerId)
    
    if (!player) {
        return res.status(404).send("Player not found.")
    }
    const playerRating = Number(calculateRating(player))
    res.send(`Player ${player.name} with ID ${player.id} has a rating of ${playerRating}.`)
})

// Check you health route
app.get("/api/v1/health", (req, res) =>{
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    };
    res.json(healthData)
})

export default app;