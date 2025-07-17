import express from 'express';
import { errorHandlerMiddleware } from './interfaces/middlewares/errorHandlerMiddleware.js';
import gameModel from './infrastructure/database/models/gameModel.js';
import { Game } from './domain/entities/Game.js';
import { GameResponseDTO } from './application/DTOs/GameResponseDTO.js';
import { CreateGameDTO } from './application/DTOs/CreateGameDTO.js';
import { UpdateGameDTO } from './application/DTOs/UpdateGameDTO.js'
import { DeleteGameDTO } from './application/DTOs/DeleteGameDTO.js';
import { PatchGameDTO } from './application/DTOs/PatchGameDTO.js';
import { GameRepository } from './infrastructure/repositories/GameRepository.js';
import { CreateGameUseCase } from './application/use-cases/CreateGameUseCase.js';
import { GetGameByIdUseCase } from './application/use-cases/GetGameByIdUseCase.js';
import { UpdateGameUseCase } from './application/use-cases/UpdateGameUseCase.js';
import { DeleteGameUseCase } from './application/use-cases/DeleteGameUseCase.js';
import { PatchGameUseCase } from './application/use-cases/PatchGameUseCase.js';
import { createGameController } from './interfaces/controllers/gameController.js';
import { getGameByIdController } from './interfaces/controllers/gameController.js';
import { updateGameByIdController } from './interfaces/controllers/gameController.js';
import { deleteGameByIdController } from './interfaces/controllers/gameController.js';
import { patchGameByIdController } from './interfaces/controllers/gameController.js';
import { createGameRoutes } from './interfaces/routes/gameRoutes.js';
import { getGameRoutes } from './interfaces/routes/gameRoutes.js'
import { updateGameRoutes } from './interfaces/routes/gameRoutes.js';
import { deleteGameRoutes } from './interfaces/routes/gameRoutes.js';
import { patchGameRoutes } from './interfaces/routes/gameRoutes.js';

const app = express();
app.use(express.json());

const gameMdel = gameModel;
const gameRepository = new GameRepository(gameMdel);
const createGameUseCase = new CreateGameUseCase(gameRepository);
const getGameByIdUseCase = new GetGameByIdUseCase(gameRepository);
const updateGameByIdUseCase = new UpdateGameUseCase(gameRepository);
const deleteGameByIdUseCase = new DeleteGameUseCase(gameRepository);
const patchGameByIdUseCase = new PatchGameUseCase(gameRepository);
const createGameControll = createGameController(createGameUseCase, CreateGameDTO, Game);
const getGameIdController = getGameByIdController(getGameByIdUseCase, GameResponseDTO, Game);
const updateGameIdController = updateGameByIdController(updateGameByIdUseCase, UpdateGameDTO, Game);
const deleteGameIdController = deleteGameByIdController(deleteGameByIdUseCase, DeleteGameDTO);
const patchGameIdController = patchGameByIdController(patchGameByIdUseCase, PatchGameDTO);
const gameRoutes = createGameRoutes(createGameControll);
const getGameRoute = getGameRoutes(getGameIdController);
const updateGameRoute = updateGameRoutes(updateGameIdController);
const deleteGameRoute = deleteGameRoutes(deleteGameIdController);
const patchGameRoute = patchGameRoutes(patchGameIdController);

app.use('/api', gameRoutes);
app.use('/api', getGameRoute);
app.use('/api', updateGameRoute);
app.use('/api', deleteGameRoute);
app.use('/api', patchGameRoute);
app.use(errorHandlerMiddleware);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

export default app;
