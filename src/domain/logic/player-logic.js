import {
    createPlayerDB,
    getPlayerByIdDB,
    updatePlayerById,
    deletePlayerById
  } from "../../infrastructure/services/player-db-service.js";
  
  export async function createPlayer(data) {
    if (!data.name || !data.age || !data.email) {
      const err = new Error("Missing required player data");
      err.status = 400;
      throw err;
    }
    return await createPlayerDB(data);
  }
  
  export async function getPlayerById(id) {
    const player = await getPlayerByIdDB(id);
    if (!player) {
      const err = new Error(`Player with id ${id} not found`);
      err.status = 404;
      throw err;
    }
    return player;
  }
  
  export async function updatePlayer(id, data) {
    if (!data.name && !data.age && !data.email) {
      const err = new Error("No data provided to update player");
      err.status = 400;
      throw err;
    }
    const updatedPlayer = await updatePlayerById(id, data);
    if (!updatedPlayer) {
      const err = new Error(`Player with id ${id} not found`);
      err.status = 404;
      throw err;
    }
    return updatedPlayer;
  }
  
  export async function deletePlayer(id) {
    const player = await getPlayerByIdDB(id);
    if (!player) {
      const err = new Error(`Player with id ${id} not found`);
      err.status = 404;
      throw err;
    }
    await deletePlayerById(id);
    return { message: `Player with id ${id} deleted successfully` };
  }
  