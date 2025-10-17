import request from "supertest";
import app from "../app.js";

describe("USER API", () => {
    // Test GET /api/users
     test("should return all users",async () => {
        const res=await request(app).get("/api/users")

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0)
    })

    // Test GET /api/users/:id

    test("should return a single user by id",async () => {
        const res=await request(app).get("/api/users/2")

        expect(res.statusCode).toBe(200);
        expect(res.body.name).toBe("node");
    })

    // Test GET /api/users/:id (Not Found)
    test("should return 404 for non-existing user ",async () => {
        const res=await request(app).get("/api/users/99")

        expect(res.statusCode).toBe(404);
        expect(res.body.message).toBe("User not found");
    })

    // Test POST /api/users
    
    test("should create a new user",async () => {
        const res=await request(app).post("/api/users").send({name:"New User",email:"new@gmail.com"})

        expect(res.statusCode).toBe(201);
        expect(res.body.name).toBe("New User");
    })

    // Test POST /api/users with Invalid data

    test("should return 400 when data is missing", async () => {
        const res=await request(app).post("/api/users").send({name:""})

        expect(res.statusCode).toBe(400);
        expect(res.body.message).toBe("Name and Email Required")
    })

})