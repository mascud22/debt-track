import express from "express";
import { registerUser, signInUsers, signOutUser, } from "../routesControllers/authControllers.js";

const router = express.Router();

router.post("/sign-up", registerUser);
router.post("/sign-in", signInUsers);
router.post("/sign-out", signOutUser);

export default router;