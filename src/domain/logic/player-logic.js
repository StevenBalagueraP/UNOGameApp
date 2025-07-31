export function makeCreatePlayerLogic({ createPlayerDB}){
  return async function createPlayerLogic(data) {
    if (!data.name || !data.age || !data.email) {
      throw { 
        status: 400, 
        message: "Missing required player data: name, age, or email"
      };
    };
    return await createPlayerDB(data);
  }
}

export function makeGetPlayerByIdLogic({ getPlayerByIdDB }) {
  return async function getPlayerByIdLogic(id) {
    if (!id) {
      throw { 
        status: 400, 
        message: "Player ID is required" 
      };
    }
    const player = await getPlayerByIdDB(id);
    if (!player) {
      throw { 
        status: 404, 
        message: `Player with id ${id} not found` 
      };
    }
    return player;
  }
}

export function makeUpdatePlayerLogic({ updatePlayerById }) {
  return async function updatePlayerLogic(id, data) {
    if (!id || !data.name && !data.age && !data.email) {
      throw { 
        status: 400, 
        message: "Player ID and data are required" 
      };
    }
    const updatedPlayer = await updatePlayerById(id, data);
    if (!updatedPlayer) {
      throw { 
        status: 404, 
        message: `Player with id ${id} not found` 
      };
    }
    return updatedPlayer;
  }
}

export function makeDeletePlayerLogic({ deletePlayerById, getPlayerByIdDB }) {
  return async function deletePlayerLogic(id) {
    if (!id) {
      throw { 
        status: 400, 
        message: "Player ID is required" 
      };
    }
    const player = await getPlayerByIdDB(id);
    if (!player) {
      throw { 
        status: 404, 
        message: `Player with id ${id} not found` 
      };
    }
    await deletePlayerById(id);
    return { message: `Player with id ${id} deleted successfully` };
  }
}