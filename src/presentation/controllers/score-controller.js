export function makeCreateScoreController({ createScoreLogic }) {
    return async function createScoreController(req, res, next) {
        const result = await createScoreLogic(req.body);
        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(201).json(result.value);
    }
} 

export function makeGetScoreByIdController({ getScoreByIdLogic }) {
    return async function getScoreByIdController(req, res, next) {
        const scoreId = req.params.id;
        const score = await getScoreByIdLogic(scoreId);
        if (score.isLeft) {
            const error = score.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(200).json(score.value);
    }
}

export function makeUpdateScoreByIdController({ updateScoreByIdLogic }) {
    return async function updateScoreByIdController(req, res, next) {
        const scoreId = req.params.id;
        const updatedScore = await updateScoreByIdLogic(scoreId, req.body);
        if (updatedScore.isLeft) {
            const error = updatedScore.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(200).json(updatedScore.value);
    }
}

export function makeDeleteScoreByIdController({ deleteScoreByIdLogic }) {
    return async function deleteScoreByIdController(req, res, next) {
        const scoreId = req.params.id;
        const deletedScore = await deleteScoreByIdLogic(scoreId);
        if (deletedScore.isLeft) {
            const error = deletedScore.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        return res.status(204).send(); 
    }
}

export function makeGetScoresByIdGameRuleController({ getScoresByIdGameRuleLogic }) {
    return async function getScoresByIdGameRuleController(req, res, next) {
        const idGameRule = req.params.id;
        const scores = await getScoresByIdGameRuleLogic(idGameRule);
        if (scores.isLeft) {
            const error = scores.value;
            return next({                                                                                                                            
                status: error.status,
                message: error.message,
                value: error.value                                                  ,     
            });
        }                                                                                                                                       
        return res.status(200).json(scores.value);
    }
}