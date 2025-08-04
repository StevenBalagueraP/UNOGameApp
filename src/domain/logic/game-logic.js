export function makeCreateGameLogic(createGameDB){
  return async function createGameLogic(data){
    if (!data.name || !data.gender || !data.platform) {
      return { ok: false, status: 400, message: "Missing required game data" };
    }
    const createGame = await createGameDB(data);
    return { ok: true, value: createGame };
  }
}
export function makeGetGameByIdLogic(getGameByIdDB) {
    return async function getGameByIdLogic(id) {
      if (!id) {
        return { ok: false, status: 400, message: "Game ID is required" };
      }
      const game = await getGameByIdDB(id);
      if (!game) {
        return { ok: false, status: 404, message: `Game with id ${id} not found` };
      }
      return { ok: true, value: game };
  };
}

export function makeUpdateGameByIdLogic(updateGameById) {
    return async function updateGameByIdLogic(id, data) {
      if (!id || !data) {
        return { ok: false, status: 400, message: "Game ID and data are required" };
      }
      const updatedGame = await updateGameById(id, data);
      if (!updatedGame) {
        return { ok: false, status: 404, message: `Game with id ${id} not found` };
      }
      return { ok: true, value: updatedGame };
  };
}
  
export function makeDeeleteGameByIdLogic(deleteGameById, getGameByIdDB) {
    return async function deleteGameByIdLogic(id) {
      if (!id) {
        return { ok: false, status: 400, message: "Game ID is required" };
      }
      const game = await getGameByIdDB(id);
      if (!game) {
        return { ok: false, status: 404, message: `Game with id ${id} not found` };
      }
      const deletedGame = await deleteGameById(id);

      return { ok: true, value: deletedGame };
  };
}
 
export function makePatchGameByIdLogic(patchGameById, getGameByIdDB) {
  return async function patchGameByIdLogic(id, description) {
    if (!id || !description) {
      return { ok: false, status: 400, message: "Game ID and description are required" };
    }
    const game = await getGameByIdDB(id);
    if (!game) {
      return { ok: false, status: 404, message: `Game with id ${id} not found` };
    }
    const updatedGame = await patchGameById(id, description);
    return { ok: true, value: updatedGame };
  };
}
