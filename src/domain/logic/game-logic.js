import { createGameDB, getGameByIdDB, updateGameById, deleteGameById } from "../../infrastructure/services/game-db-service.js";

export async function createGameLogic(data) {
  if (!data.name || !data.gender || !data.platform) {
    throw new Error("Missing required fields: name, gender or platform");
  }
  return await createGameDB(data);
}

export async function getGameByIdLogic(id) {
  if (!id) {
    throw new Error("Game ID is required");
  }
  const game = await getGameByIdDB(id);
  if (!game) {
    throw new Error("Game not found");
  }
  return game;
}

export async function updateGameByIdLogic(id, data) {
  if (!id || !data) {
    throw new Error("Game ID and data are required");
  }
  const game = await getGameByIdDB(id);
  if (!game) {
    throw new Error("Game not found");
  }
  return await updateGameById(id, data);
}

export async function deleteGameByIdLogic(id) {
  if (!id) {
    throw new Error("Game ID is required");
  }
  const game = await getGameByIdDB(id);
  if (!game) {
    throw new Error("Game not found");
  }
  await deleteGameById(id);
}