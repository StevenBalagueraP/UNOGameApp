export function makeCreateScoreController({ createScoreLogic }) {
    return async function createScoreController(req, res, next) {
        try {
            const result = await createScoreLogic(req.body);
            res.status(201).json(result);
        } catch (error) {
            next(error); 
        }
    }
} 

export function makeGetScoreByIdController({ getScoreByIdLogic }) {
    return async function getScoreByIdController(req, res, next) {
        try {
            const scoreId = req.params.id;
            const score = await getScoreByIdLogic(scoreId);
            res.status(200).json(score);
        } catch (error) {
            next(error); 
        }
    }
}

export function makeUpdateScoreByIdController({ updateScoreByIdLogic }) {
    return async function updateScoreByIdController(req, res, next) {
        try {
            const scoreId = req.params.id;
            const updatedScore = await updateScoreByIdLogic(scoreId, req.body);
            res.status(200).json(updatedScore);
        } catch (error) {
            next(error); 
        }
    }
}

export function makeDeleteScoreByIdController({ deleteScoreByIdLogic }) {
    return async function deleteScoreByIdController(req, res, next) {
        try {
            const scoreId = req.params.id;
            await deleteScoreByIdLogic(scoreId);
            res.status(204).send(); 
        } catch (error) {
            next(error); 
        }
    }
}

