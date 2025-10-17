
import express from "express";
import { createUser, getUser, getUserById } from "../Controllers/userController.js";


const router=express.Router();

router.get("/",getUser)
router.get("/:id",getUserById)
router.post("/",createUser)

export default router; 