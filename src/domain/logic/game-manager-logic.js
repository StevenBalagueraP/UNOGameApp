import {
    createGameManagerDB,
    getGameManagerByIdDB,
    updateGameManagerById,
    deleteGameManagerById
  } from "../../infrastructure/services/game-manager-db-service.js";
  
  export async function createGameManager(data) {
    if (!data.title || !data.status || !data.maxPlayers) {
      const err = new Error("Missing required game manager data");
      err.status = 400;
      throw err;
    }
    return await createGameManagerDB(data);
  }
  
  export async function getGameManagerById(id) {
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
      const err = new Error(`Game Manager with id ${id} not found`);
      err.status = 404;
      throw err;
    }
    return gameManager;
  }
  
  export async function updateGameManager(id, data) {
    if (!data.title || !data.status || !data.maxPlayers) {
      const err = new Error("No data provided to update game manager");
      err.status = 400;
      throw err;
    }
    const updatedGameManager = await updateGameManagerById(id, data);
    if (!updatedGameManager) {
      const err = new Error(`Game Manager with id ${id} not found`);
      err.status = 404;
      throw err;
    }
    return updatedGameManager;
  }
  
  export async function deleteGameManager(id) {
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
      const err = new Error(`Game Manager with id ${id} not found`);
      err.status = 404;
      throw err;
    }
    await deleteGameManagerById(id);
    return { message: `Game Manager with id ${id} deleted successfully` };
  }
  