import { Router } from 'express';
import { createGameController, getGameByIdController,  updateGameByIdController, deleteGameByIdController } from '../controllers/game-controller.js';

const gameRoutes = Router();

gameRoutes.post('/game', createGameController);
gameRoutes.get('/game/:id', getGameByIdController);
gameRoutes.put('/game/:id', updateGameByIdController);
gameRoutes.delete('/game/:id', deleteGameByIdController);

export default gameRoutes;
