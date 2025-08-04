export function makeCreateScoreController({ createScoreLogic }) {
    return async function createScoreController(req, res, next) {
        const result = await createScoreLogic(req.body);
        if (!result.ok) {
            return next({
                status: result.status,
                message: result.error || result.message || "Unknown error"
            });
        }
        return res.status(201).json(result.value);
    }
} 

export function makeGetScoreByIdController({ getScoreByIdLogic }) {
    return async function getScoreByIdController(req, res, next) {
        const scoreId = req.params.id;
        const score = await getScoreByIdLogic(scoreId);
        if (!score.ok) {
            return next({
                status: score.status,
                message: score.error || score.message || "Unknown error"
            });
        }
        return res.status(200).json(score.value);
    }
}

export function makeUpdateScoreByIdController({ updateScoreByIdLogic }) {
    return async function updateScoreByIdController(req, res, next) {
        const scoreId = req.params.id;
        const updatedScore = await updateScoreByIdLogic(scoreId, req.body);
        if (!updatedScore.ok) {
            return next({
                status: updatedScore.status,
                message: updatedScore.error || updatedScore.message || "Unknown error"
            });
        }
        return res.status(200).json(updatedScore.value);
    }
}

export function makeDeleteScoreByIdController({ deleteScoreByIdLogic }) {
    return async function deleteScoreByIdController(req, res, next) {
        const scoreId = req.params.id;
        const deletedScore = await deleteScoreByIdLogic(scoreId);
        if (!deletedScore.ok) { 
            return next({
                status: deletedScore.status,
                message: deletedScore.error || deletedScore.message || "Unknown error"
            });
        }
        return res.status(204).send(); 
    }
}

export function makeGetScoresByIdGameRuleController({ getScoresByIdGameRuleLogic }) {
    return async function getScoresByIdGameRuleController(req, res, next) {
        const idGameRule = req.params.id;
        const scores = await getScoresByIdGameRuleLogic(idGameRule);
        if (!scores.ok) {
            return next({
                status: scores.status,
                message: scores.error || scores.message || "Unknown error"
            });
        }
        return res.status(200).json(scores.data);
    }
}