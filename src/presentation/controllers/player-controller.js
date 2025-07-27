import { createPlayer, getPlayerById, updatePlayer, deletePlayer } from "../../domain/logic/player-logic.js";

export async function createPlayerController(req, res, next) {
    try {
        const result = await createPlayer(req.body);
        res.status(201).json(result);
    } catch (error) {
        next(error); 
    }
}

export async function getPlayerByIdController(req, res, next) {
    try {
        const playerId = req.params.id;
        const player = await getPlayerById(playerId);
        res.status(200).json(player);
    } catch (error) {
        next(error); 
    }
}

export async function updatePlayerController(req, res, next) {
    try {
        const playerId = req.params.id;
        const updatedPlayer = await updatePlayer(playerId, req.body);
        res.status(200).json(updatedPlayer);
    } catch (error) {
        next(error); 
    }
}

export async function deletePlayerController(req, res, next) {
    try {
        const playerId = req.params.id;
        await deletePlayer(playerId);
        res.status(204).send(); 
    } catch (error) {
        next(error); 
    }
}