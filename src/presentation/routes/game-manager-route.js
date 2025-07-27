import { createGameManagerController, getGameManagerByIdController, updateGameManagerController, deleteGameManagerController } from "../controllers/game-manager-controller.js";

import { Router } from 'express';

const gameManagerRoutes = Router();

gameManagerRoutes.post('/games', createGameManagerController);
gameManagerRoutes.get('/games/:id', getGameManagerByIdController);
gameManagerRoutes.put('/games/:id', updateGameManagerController);
gameManagerRoutes.delete('/games/:id', deleteGameManagerController);

export default gameManagerRoutes;