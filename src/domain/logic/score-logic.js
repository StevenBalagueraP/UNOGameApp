export function makeCreateScoreLogic({ createScoreDB }) {
    return async function createScoreLogic(data) {
      if (!data.score || !data.idPlayer || !data.idGameManager) {
        throw {
          status: 400,
          message: "Missing required score data"
        };
      }
      return await createScoreDB(data);
  };
}

export function makeGetScoreByIdLogic({ getScoreByIdDB }) {
    return async function getScoreByIdLogic(id) {
      if (!id) {
        throw {
          status: 400,
          message: "Score ID is required"
        };
      }
      const score = await getScoreByIdDB(id);
      if (!score) {
        throw {
          status: 404,
          message: `Score with id ${id} not found`
        };
      }
      return score;
    };
}

export function makeUpdateScoreByIdLogic({ updateScoreById }) {
  return async function updateScoreByIdLogic(id, data) {
    if (!id || !data.idPlayer || !data.idGameManager) {
      throw {
        status: 400,
        message: "Score ID and data are required"
      };
    }
    const updateScore = await updateScoreById(id, data);
    if (!updateScore) {
      throw {
        status: 404,
        message: `Score with id ${id} not found`
      };
    }
    return updateScore;
  };
}


export function makeDeleteScoreByIdLogic({ deleteScoreById, getScoreByIdDB }) {
  return async function deleteScoreByIdLogic(id) {
    if (!id) {
      throw {
        status: 400,
        message: "Score ID is required"
      };
    }
    const score = await getScoreByIdDB(id);
    if (!score) {
      throw {
        status: 404,
        message: `Score with id ${id} not found`
      };
    }
    await deleteScoreById(id);
    return {
      message: `Score with id ${id} deleted successfully`
    };
  };
}
