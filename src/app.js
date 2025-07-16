import express from 'express';
import { errorHandlerMiddleware } from './interfaces/middlewares/errorHandlerMiddleware.js';
import gameModel from './infrastructure/database/models/gameModel.js';
import { Game } from './domain/entities/Game.js';
import { GameResponseDTO } from './application/DTOs/GameResponseDTO.js';
import { CreateGameDTO } from './application/DTOs/CreateGameDTO.js';
import { UpdateGameDTO } from './application/DTOs/UpdateGameDTO.js'
import { GameRepository } from './infrastructure/repositories/GameRepository.js';
import { CreateGameUseCase } from './application/use-cases/CreateGameUseCase.js';
import { GetGameByIdUseCase } from './application/use-cases/GetGameByIdUseCase.js';
import { UpdateGameUseCase } from './application/use-cases/UpdateGameUseCase.js';
import { createGameController } from './interfaces/controllers/gameController.js';
import { getGameByIdController } from './interfaces/controllers/gameController.js';
import { updateGameByIdController } from './interfaces/controllers/gameController.js';
import { createGameRoutes } from './interfaces/routes/gameRoutes.js';
import { getGameRoutes } from './interfaces/routes/gameRoutes.js'
import { updateGameRoutes } from './interfaces/routes/gameRoutes.js';

const app = express();

app.use(express.json());

const gameMdel = gameModel;
const gameRepository = new GameRepository(gameMdel);
const createGameUseCase = new CreateGameUseCase(gameRepository);
const getGameByIdUseCase = new GetGameByIdUseCase(gameRepository);
const updateGameByIdUseCase = new UpdateGameUseCase(gameRepository);
const gameController = createGameController(createGameUseCase, CreateGameDTO, Game);
const gameByIdController = getGameByIdController(getGameByIdUseCase, GameResponseDTO, Game);
const updateGameIdController = updateGameByIdController(updateGameByIdUseCase, UpdateGameDTO, Game);
const gameRoutes = createGameRoutes(gameController);
const getGameRoute = getGameRoutes(gameByIdController);
const updateGameRoute = updateGameRoutes(updateGameIdController);

app.use('/api', gameRoutes);
app.use('/api', getGameRoute);
app.use('/api', updateGameRoute);
app.use(errorHandlerMiddleware);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

export default app;
