import { Either } from "./monad-logic.js";
import { CredentialError } from "../error/credential-errors.js";
import { ServerError, NotFoundError } from "../error/general-errors.js";
import { validateData } from "./validateData.js";

export function makeCreateScoreLogic({ createScoreDB }) {
    return async function createScoreLogic(data) {
      const requiredFields = ["score", "idUser", "idGameRule"];
      if (!validateData(data, requiredFields)) {
        return Either.Left(CredentialError(data));
      }
      const createdScore = await createScoreDB(data);
      if (!createdScore) {
        return Either.Left(ServerError("Score", data));
      }
      return Either.Right(createdScore);
  };
}

export function makeGetScoreByIdLogic({ getScoreByIdDB }) {
    return async function getScoreByIdLogic(id) {
      if (!id) {
        return Either.Left(CredentialError({ id }) );
      }
      const score = await getScoreByIdDB(id);
      if (!score) {
        return Either.Left(NotFoundError("Score", id));
      }
      return Either.Right(score);
    };
}

export function makeUpdateScoreByIdLogic({ updateScoreById }) {
  return async function updateScoreByIdLogic(id, data) {
    const requiredFields = ["score", "idUser", "idGameRule"];
    if (!id || !validateData(data, requiredFields)) {
      return Either.Left(CredentialError({ id, ...data }));
    }
    const updateScore = await updateScoreById(id, data);
    if (!updateScore) {
      return Either.Left(ServerError("Score", { id, ...data }));
    }
    return Either.Right(updateScore);
  };
}


export function makeDeleteScoreByIdLogic({ deleteScoreById, getScoreByIdDB }) {
  return async function deleteScoreByIdLogic(id) {
    if (!id) {
      return Either.Left(CredentialError({ id }) );
    }
    const score = await getScoreByIdDB(id);
    if (!score) {
      return Either.Left(NotFoundError("Score", id));
    }
    await deleteScoreById(id);
    return Either.Right({ message: "Score deleted successfully" });
  };
}

export function makeGetScoresByIdGameRuleLogic({ getScoresByIdGameRule, getUsersByIdsDB }) {
  return async function getScoresByIdGameRuleLogic(idGameRule) {
    if (!idGameRule) {
      return Either.Left(CredentialError({ idGameRule }) );
    }

    const scores = await getScoresByIdGameRule(idGameRule);
    if (!scores) {
      return Either.Left(NotFoundError("Game Rule", idGameRule));
    }
    const userIds = scores.map(score => score.dataValues.idUser);
    const users = await getUsersByIdsDB(userIds);
    if (!users) {
      return Either.Left(NotFoundError("Users", userIds));
    }

    const userMap = {};
    for (const user of users) {
      userMap[user.idUser] = user.userName;
    }

    const formattedScores = {};
    for (const score of scores) {
      const { idUser, score: userScore } = score.dataValues; 
      const username = userMap[idUser];
      if (username) {
        formattedScores[username] = userScore;
      }
    }
    return Either.Right({
      gameId: idGameRule, scores: formattedScores 
    });
  };
}
