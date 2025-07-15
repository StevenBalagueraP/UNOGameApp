import express from 'express';
import { errorHandlerMiddleware } from './interfaces/middlewares/errorHandlerMiddleware.js';
import gameModel from './infrastructure/database/models/gameModel.js';
import { Game } from './domain/entities/Game.js';
import { CreateGameDTO } from './application/DTOs/CreateGameDTO.js';
import { GameRepository } from './infrastructure/repositories/GameRepository.js';
import { CreateGameUseCase } from './application/use-cases/CreateGameUseCase.js';
import { createGameController } from './interfaces/controllers/gameController.js';
import { createGameRoutes } from './interfaces/routes/gameRoutes.js';


const app = express();

app.use(express.json());


const gameMdel = gameModel;
const gameRepository = new GameRepository(gameMdel);
const createGameUseCase = new CreateGameUseCase(gameRepository);
const gameController = createGameController(createGameUseCase, CreateGameDTO, Game);
const gameRoutes = createGameRoutes(gameController);

app.use('/api', gameRoutes);
app.use(errorHandlerMiddleware);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

export default app;
