import { createGameManager, getGameManagerById, updateGameManager, deleteGameManager } from "../../domain/logic/game-manager-logic.js";

export async function createGameManagerController(req, res, next) {
    try {
        const result = await createGameManager(req.body);
        res.status(201).json(result);
    } catch (error) {
        next(error); 
    }
}

export async function getGameManagerByIdController(req, res, next) {
    try {
        const gameManagerId = req.params.id;
        const gameManager = await getGameManagerById(gameManagerId);
        res.status(200).json(gameManager);
    } catch (error) {
        next(error); 
    }
}

export async function updateGameManagerController(req, res, next) {
    try {
        const gameManagerId = req.params.id;
        const updatedGameManager = await updateGameManager(gameManagerId, req.body);
        res.status(200).json(updatedGameManager);
    } catch (error) {
        next(error); 
    }
}

export async function deleteGameManagerController(req, res, next) {
    try {
        const gameManagerId = req.params.id;
        await deleteGameManager(gameManagerId);
        res.status(204).send(); 
    } catch (error) {
        next(error); 
    }
}