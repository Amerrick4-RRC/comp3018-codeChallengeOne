import request from "supertest";
import app from "../src/app";
import { addNewPlayer, calculateRating, getAllPlayers, getPlayerById } from "../src/services/playerServices";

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