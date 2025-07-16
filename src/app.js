import express from 'express';
import { errorHandlerMiddleware } from './interfaces/middlewares/errorHandlerMiddleware.js';
import gameModel from './infrastructure/database/models/gameModel.js';
import { Game } from './domain/entities/Game.js';
import { GameResponseDTO } from './application/DTOs/GameResponseDTO.js';
import { CreateGameDTO } from './application/DTOs/CreateGameDTO.js';
import { GameRepository } from './infrastructure/repositories/GameRepository.js';
import { CreateGameUseCase } from './application/use-cases/CreateGameUseCase.js';
import { GetGameByIdUseCase } from './application/use-cases/GetGameByIdUseCase.js'
import { createGameController } from './interfaces/controllers/gameController.js';
import { createGameRoutes } from './interfaces/routes/gameRoutes.js';
import { getGameByIdController } from './interfaces/controllers/gameController.js';
import { getGameRoutes } from './interfaces/routes/gameRoutes.js';

const app = express();

app.use(express.json());

const gameMdel = gameModel;
const gameRepository = new GameRepository(gameMdel);
const createGameUseCase = new CreateGameUseCase(gameRepository);
const getGameByIdUseCase = new GetGameByIdUseCase(gameRepository);
const gameController = createGameController(createGameUseCase, CreateGameDTO, Game);
const gameByIdController = getGameByIdController(getGameByIdUseCase, GameResponseDTO, Game);
const gameRoutes = createGameRoutes(gameController);
const getGameRoute = getGameRoutes(gameByIdController);

app.use('/api', gameRoutes);
app.use('/api', getGameRoute);
app.use(errorHandlerMiddleware);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

export default app;
