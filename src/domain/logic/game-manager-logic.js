export function makeCreateGameManagerLogic(createGameManagerDB) {
  return async function createGameManagerLogic(data) {
    if (!data.title || !data.status || !data.maxPlayers) {
      return { ok: false, status: 400, message: "Missing required game manager data" };
    }
    const createdGameManager = await createGameManagerDB(data);
    return { ok: true, value: createdGameManager };
  };
}

export function makeGetGameManagerByIdLogic(getGameManagerByIdDB) {
  return async function getGameManagerByIdLogic(id) {
    if (!id) {
      return { ok: false, status: 400, message: "Game Manager ID is required" };
    }
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
      return { ok: false, status: 404, message: `Game Manager with id ${id} not found`};
    }
    return { ok: true, value: gameManager };
  };
}
  
export function makeUpdateGameManagerByIdLogic(updateGameManagerById) {
  return async function updateGameManagerByIdLogic(id, data) {
    if (!id || !data.title || !data.status || !data.maxPlayers) {
      return { ok: false, status: 400, message: "Game Manager ID and data are required" };
    }
    const updatedGameManager = await updateGameManagerById(id, data);
    if (!updatedGameManager) {
      return { ok: false, status: 404, message: `Game Manager with id ${id} not found` };
    }
    return { ok: true, value: updatedGameManager};
  };
}

export function makeDeleteGameManagerByIdLogic(deleteGameManagerById, getGameManagerByIdDB) {
  return async function deleteGameManagerByIdLogic(id) {
    if (!id) {
      return { ok: false, status: 400, message: "Game Manager ID is required"};
    }
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
      return { ok: false, status: 404, message: `Game Manager with id ${id} not found`};
    }
    await deleteGameManagerById(id);
    return { ok: true };
  };
}