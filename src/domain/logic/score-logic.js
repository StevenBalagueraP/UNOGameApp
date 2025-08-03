export function makeCreateScoreLogic({ createScoreDB }) {
    return async function createScoreLogic(data) {
      if (!data.score || !data.idUser || !data.idGameRule) {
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
    if (!id || !data.idUser || !data.idGameRule) {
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

export function makeGetScoresByIdGameRuleLogic({ getScoresByIdGameRule, getUsersByIdsDB }) {
  return async function getScoresByIdGameRuleLogic(idGameRule) {
    if (!idGameRule) {
      return { ok: false, status: 400, message: "Game Rule ID is required" };
    }

    const scores = await getScoresByIdGameRule(idGameRule);
    const userIds = scores.map(score => score.dataValues.idUser); // <-- fix aquí
    const users = await getUsersByIdsDB(userIds);

    const userMap = {};
    for (const user of users) {
      userMap[user.idUser] = user.userName;
    }

    const formattedScores = {};
    for (const score of scores) {
      const { idUser, score: userScore } = score.dataValues; // <-- fix aquí
      const username = userMap[idUser];
      if (username) {
        formattedScores[username] = userScore;
      }
    }

    return {
      ok: true,
      data: {
        gameId: idGameRule,
        scores: formattedScores
      }
    };
  };
}
