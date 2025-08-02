export function makeCreateScoreLogic({ createScoreDB }) {
    return async function createScoreLogic(data) {
      if (!data.score || !data.idPlayer || !data.idGameManager) {
        return { ok: false, status: 400, message: "Missing required score data" };
      }
      const createdScore = await createScoreDB(data);
      return { ok: true, value: createdScore};
  };
}

export function makeGetScoreByIdLogic({ getScoreByIdDB }) {
    return async function getScoreByIdLogic(id) {
      if (!id) {
        return { ok: false, status: 400, message: "Score ID is required" };
      }
      const score = await getScoreByIdDB(id);
      if (!score) {
        return { ok: false, status: 404, message: `Score with id ${id} not found` };
      }
      return { ok: true, value: score };
    };
}

export function makeUpdateScoreByIdLogic({ updateScoreById }) {
  return async function updateScoreByIdLogic(id, data) {
    if (!id || !data.idPlayer || !data.idGameManager) {
      return { ok: false, status: 400, message: "Score ID and player/game manager IDs are required" };
    }
    const updateScore = await updateScoreById(id, data);
    if (!updateScore) {
      return { ok: false, status: 404, message: `Score with id ${id} not found` };
    }
    return { ok: true, value: updateScore };
  };
}


export function makeDeleteScoreByIdLogic({ deleteScoreById, getScoreByIdDB }) {
  return async function deleteScoreByIdLogic(id) {
    if (!id) {
      return { ok: false, status: 400, message: "Score ID is required"}
    }
    const score = await getScoreByIdDB(id);
    if (!score) {
      return { ok: false, status: 404, message: `Score with id ${id} not found`};
    }
    await deleteScoreById(id);
    return { ok: true}
  };
}
