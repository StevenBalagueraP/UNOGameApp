import { createPlayerController, getPlayerByIdController, updatePlayerController, deletePlayerController } from "../controllers/player-controller.js";

import { Router } from 'express';

const playerRoutes = Router();

playerRoutes.post('/player', createPlayerController);
playerRoutes.get('/player/:id', getPlayerByIdController);
playerRoutes.put('/player/:id', updatePlayerController);
playerRoutes.delete('/player/:id', deletePlayerController);

export default playerRoutes;