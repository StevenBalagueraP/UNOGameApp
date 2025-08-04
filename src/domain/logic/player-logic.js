export function makeCreatePlayerLogic({ createPlayerDB}){
  return async function createPlayerLogic(data) {
    if (!data.name || !data.age || !data.email) {
      return { ok: false, status: 400, message: "Missing required player data" };
    };
    const createdPlayer = await createPlayerDB(data);
    return { ok: true, value: createdPlayer };
  }
}

export function makeGetPlayerByIdLogic({ getPlayerByIdDB }) {
  return async function getPlayerByIdLogic(id) {
    if (!id) {
      return { ok: false, status: 400, message: "Player ID is required" };
    }
    const player = await getPlayerByIdDB(id);
    if (!player) {
      return { ok: false, status: 404, message: `Player with id ${id} not found` };
    }
    return { ok: true, value: player };
  }
}

export function makeUpdatePlayerLogic({ updatePlayerById }) {
  return async function updatePlayerLogic(id, data) {
    if (!id || !data.name && !data.age && !data.email) {
      return { ok: false, status: 400, message: "Player ID and at least one field to update are required" };
    }
    const updatedPlayer = await updatePlayerById(id, data);
    if (!updatedPlayer) {
      return { ok: false, status: 404, message: `Player with id ${id} not found` };
    }
    return { ok: true, value: updatedPlayer };
  }
}

export function makeDeletePlayerLogic({ deletePlayerById, getPlayerByIdDB }) {
  return async function deletePlayerLogic(id) {
    if (!id) {
      return { ok: false, status: 400, message: "Player ID is required"}
    }
    const player = await getPlayerByIdDB(id);
    if (!player) {
      return { ok: false, status: 404, message: `Player with id ${id} not found`};
    }
    await deletePlayerById(id);
    return { ok: true };
  }
}