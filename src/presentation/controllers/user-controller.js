import { createUserLogic, loginUserLogic } from "../../domain/logic/user-logic.js";

export async function createUserController(req, res, next) {
    try {
        await createUserLogic(req.body);
        res.status(201).json("User Registered Successfully");
    } catch (error) {
        next(error); 
    }
}

export async function loginUserController(req, res, next) {
    try {
        const token = await loginUserLogic(req.body);
        res.status(200).json(token);
    } catch (error) {
        next(error); 
    }
}