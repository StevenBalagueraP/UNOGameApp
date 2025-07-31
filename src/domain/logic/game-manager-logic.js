export function makeCreateGameManagerLogic(createGameManagerDB) {
  return async function createGameManagerLogic(data) {
    if (!data.title || !data.status || !data.maxPlayers) {
      throw { status: 400, message: "Missing required fields: title, status or maxPlayers" };
    }
    return await createGameManagerDB(data);
  };
}

export function makeGetGameManagerByIdLogic(getGameManagerByIdDB) {
  return async function getGameManagerByIdLogic(id) {
    if (!id) {
      throw { status: 400, message: "Game Manager ID is required" };
    }
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
      throw { status: 404, message: "Game Manager not found" };
    }
    return gameManager;
  };
}
  
export function makeUpdateGameManagerByIdLogic(updateGameManagerById) {
  return async function updateGameManagerByIdLogic(id, data) {
    if (!id || !data.title || !data.status || !data.maxPlayers) {
      throw { status: 400, message: "Game Manager ID and data are required" };
    }
    const updatedGameManager = await updateGameManagerById(id, data);
    if (!updatedGameManager) {
      throw { status: 404, message: "Game Manager not found" };
    }
    return updatedGameManager;
  };
}

export function makeDeleteGameManagerByIdLogic(deleteGameManagerById, getGameManagerByIdDB) {
  return async function deleteGameManagerByIdLogic(id) {
    if (!id) {
      throw { status: 400, message: "Game Manager ID is required" };
    }
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
      throw { status: 404, message: "Game Manager not found" };
    }
    await deleteGameManagerById(id);
    return { message: `Game Manager with id ${id} deleted successfully` };
  };
}