import { createGameLogic, getGameByIdLogic,
     updateGameByIdLogic, deleteGameByIdLogic, patchGameByIdLogic } from "../../domain/logic/game-logic.js";

export async function createGameController(req, res, next) {
  try {
    const result = await createGameLogic(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error); 
  }
}

export async function getGameByIdController(req, res, next) {
    try {
        const gameId = req.params.id;
        const game = await getGameByIdLogic(gameId);
        res.status(200).json(game);
    } catch (error) {
        next(error); 
    }
}

export async function updateGameByIdController(req, res, next) {
    try {
        const gameId = req.params.id;
        const updatedGame = await updateGameByIdLogic(gameId, req.body);
        res.status(200).json(updatedGame);
    } catch (error) {
        next(error); 
    }
}

export async function deleteGameByIdController(req, res, next) {
    try {
        const gameId = req.params.id;
        await deleteGameByIdLogic(gameId);
        res.status(204).send(); 
    } catch (error) {
        next(error); 
    }
}

export async function patchGameByIdController(req, res, next) {
    try {
        const gameId = req.params.id;
        const updatedGame = await patchGameByIdLogic(gameId, req.body.description);
        res.status(200).json(updatedGame);
    } catch (error) {
        next(error); 
    }
}