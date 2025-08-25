export function makeCreateUserCardController({ createUserCardLogic }) {
    return async function createUserCardController(req, res, next) {
        const data = req.body;

        const result = await createUserCardLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const userCard = result.value;
        return res.status(201).json(userCard);
    };
}
export function makePlayACardController({ playACardLogic }) {
    return async function playACardController(req, res, next) {
        const data = req.body;

        const result = await playACardLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const userCard = result.value;
        return res.status(200).json(userCard);
    };
}

export function makeDrawACardFromDeckController({ drawACardFromDeckLogic }){
    return async function drawACardFromDeckController(req, res, next) {
        const data = req.body;

        const result = await drawACardFromDeckLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }
        const userCard = result.value;
        return res.status(200).json(userCard);
    }
}

export function makeSayUnoController({ sayUnoLogic }) {
    return async function sayUnoController(req, res, next) {
      const data = req.body;
  
      const result = await sayUnoLogic(data);
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      const response = result.value;
      return res.status(200).json(response);
    };
  }

export function makeChallengeUnoController({ challengeUnoLogic }) {
    return async function challengeUnoController(req, res, next) {
      const data = req.body;
  
      const result = await challengeUnoLogic(data);
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      const response = result.value;
      return res.status(200).json(response);
    };
  }

export function makeEndTurnController({ endTurnLogic }) {
    return async function endTurnController(req, res, next) {
      const data = req.body;
  
      const result = await endTurnLogic(data);
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      const response = result.value;
      return res.status(200).json(response);
    };
  }

export function makeEndGameController({ endGameLogic }) {
    return async function endGameController(req, res, next) {
      const data = req.body;
  
      const result = await endGameLogic(data);
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      const response = result.value;
      return res.status(200).json(response);
    };
  }
  
  export function makeGetGameStatusController({ getGameStatusLogic }) {
    return async function getGameStatusController(req, res, next) {
      const data = req.body; 
  
      const result = await getGameStatusLogic(data);
  
      if (result.isLeft) {
        const error = result.value;
        return next({
          status: error.status,
          message: error.message,
          value: error.value
        });
      }
  
      return res.status(200).json(result.value);
    };
  }

export function makeViewOwnCardsController({ viewOwnCardsLogic }){
    return async function viewOwnCardsController(req, res, next) {
        const data = req.body;

        const result = await viewOwnCardsLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const userCards = result.value;
        return res.status(200).json(userCards);
    };
}

export function makeViewGameHistoryController({ viewGameHistoryLogic }) {
    return async function viewGameHistoryController(req, res, next) {
        const data = req.body;

        const result = await viewGameHistoryLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const history = result.value;
        return res.status(200).json(history);
    };
}

export function makeViewScoresController({ viewScoresLogic }) {
    return async function viewScoresController(req, res, next) {
        const data = req.body;

        const result = await viewScoresLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        const scores = result.value;
        return res.status(200).json(scores);
    };
}

export function makeMultiplayerController({ multiplayerLogic }) {
    return async function multiplayerController(req, res, next) {
        const data = req.body;

        const result = await multiplayerLogic(data);

        if (result.isLeft) {
            const error = result.value;
            return next({
                status: error.status,
                message: error.message,
                value: error.value
            });
        }

        return res.status(200).json(result.value);
    };
}
