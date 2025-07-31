import { createGameDB, getGameByIdDB, updateGameById, deleteGameById, patchGameById } from "../../infrastructure/services/game-db-service.js";

export function makeCreateGameLogic(createGameDB){
  return async function createGameLogic(data){
    if (!data.name || !data.gender || !data.platform) {
      throw { status: 400, message: "Missing required fields: name, gender or platform" };
  }
    return await createGameDB(data);
  }
}
export function makeGetGameByIdLogic(getGameByIdDB) {
    return async function getGameByIdLogic(id) {
      if (!id) {
        throw { status: 400, message: "Game ID is required" };
      }
      const game = await getGameByIdDB(id);
      if (!game) {
        throw { status: 404, message: "Game not found" };
      }
      return game;
  };
}

export function makeUpdateGameByIdLogic(updateGameById) {
    return async function updateGameByIdLogic(id, data) {
      if (!id || !data) {
        throw { status: 400, message: "Game ID and data are required" };
      }
      const updatedGame = await updateGameById(id, data);
      if (!updatedGame) {
        throw { status: 404, message: "Game not found" };
      }
      return updatedGame;
  };
}
  
export function makeDeeleteGameByIdLogic(deleteGameById, getGameByIdDB) {
    return async function deleteGameByIdLogic(id) {
      if (!id) {
        throw { status: 400, message: "Game ID is required" };
      }
      const game = await getGameByIdDB(id);
      if (!game) {
        throw { status: 404, message: "Game not found" };
      }
      await deleteGameById(id);
  };
}
 
export function makePatchGameByIdLogic(patchGameById, getGameByIdDB) {
  return async function patchGameByIdLogic(id, description) {
    if (!id || !description) {
      throw { status: 400, message: "Game ID and description are required" };
    }
    const game = await getGameByIdDB(id);
    if (!game) {
      throw { status: 404, message: "Game not found" };
    }
    return await patchGameById(id, description);
  };
}
