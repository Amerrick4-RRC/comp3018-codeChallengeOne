import request from "supertest";
import app from "../src/app";
import { addNewPlayer, getAllPlayers, getPlayerById, players } from "../src/services/playerServices";

describe("GET /api/v1/health", ()=> {
    it("should return all required fields", async ()=> {
        //Act
        const response = await request(app).get("/api/v1/health");

        //Assert
        expect(response.status).toBe(200);
        expect(typeof response.body.uptime).toBe("number");
        expect(typeof response.body.timestamp).toBe("string");
        expect(response.body.version).toBe("1.0.0");
    })
})

describe("playerServices creates new player", ()=>{
    it("adds new player to list during current run"), ()=>{
        //Arrange
        let newPlayer = "MadMax99"
        let expected = "Player MadMax99 created with ID 4."

        // Act
        const result = addNewPlayer(newPlayer)

        // Assert
        expect(result).toBe(expected)
    }})

describe("playerService getAllPlayers fetches all players", ()=>{
    it("returns the full listing of players", ()=>{
        //Arrange
        let expected = players

        // Act
        const result = getAllPlayers()

        // Assert
        expect(result).toBe(expected)
    })
})

describe("playerServices returns player by id", ()=>{
    it("should return the desired player", ()=>{
        //Arrange
        let playerId = 1
        let expected = {id: 1, name: "ShadowStrike", wins: 25, losses: 5, totalScore: 28500}
        
        // Act
        const result = getPlayerById(playerId)

        // Assert
        expect(result).toBe(expected)
    })
})