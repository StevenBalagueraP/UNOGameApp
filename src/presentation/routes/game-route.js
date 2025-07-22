import { Router } from 'express';
import { createGameController, getGameByIdController,
      updateGameByIdController, deleteGameByIdController, patchGameByIdController } from '../controllers/game-controller.js';

const gameRoutes = Router();

gameRoutes.post('/game', createGameController);
gameRoutes.get('/game/:id', getGameByIdController);
gameRoutes.put('/game/:id', updateGameByIdController);
gameRoutes.delete('/game/:id', deleteGameByIdController);
gameRoutes.patch('/game/:id', patchGameByIdController);

export default gameRoutes;
