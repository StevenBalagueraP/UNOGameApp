import { Router } from 'express';
// Servicios de base de datos
import { getUserByUserNameDB, getUserByIdDB } from "../../../src/infrastructure/services/user-db-service.js";
import { getAllCardsDB, getCardByIdDB, getCardsByIdDB, getCardByColorAndValueDB } from "../../../src/infrastructure/services/card-service.js";
import { createUserCardDB, deleteUserCardByIdDB, getUserCardsByUserAndRuleDB, getUserCardsByIdGameRule, addCardToPlayerHand } from "../../infrastructure/services/user-card-service.js";
import { createDiscardPileDB, getTopDiscardedCardDB, getAllDiscardedCardsDB } from "../../infrastructure/services/discard-pile-db-service.js";
import { addTurnHistoryDB, getTurnHistoryByActionDB, getTurnHistoryByIdGameRule } from "../../infrastructure/services/turn-history-db-service.js";

// Lógica de negocio
import { makePlayACardLogic} from "../../domain/logic/userCard/user-card-logic.js";
import { makeCreateUserCardLogic } from "../../../src/domain/logic/userCard/create-user-card-logic.js";
import { makeDrawACardFromDeckLogic } from "../../../src/domain/logic/userCard/draw-a-card-from-deck-logic.js";
import { makePlayOrDrawACardLogic } from '../../domain/logic/userCard/play-draw-card.js';
import { makeChallengeAnotherPlayerLogic } from '../../domain/logic/userCard/chagenge-another-player.js';
import { makeVerifyGameOverLogic } from '../../domain/logic/userCard/verify-game-over-logic.js';
import { makeNextTurnLogic } from '../../domain/logic/userCard/next-turn-logic.js';
import { makeSayUNOLogic } from "../../domain/logic/userCard/say-uno-logic.js";
import { makePlaySkipCardLogic } from '../../domain/logic/userCard/skip-card-logic.js';
import { makePlayReverseCardLogic } from '../../domain/logic/userCard/reverse-card-logic.js';
import { makeDrawCardLogic } from '../../domain/logic/userCard/draw-card-deck-logic.js';
import { makeCurrentStatusGameLogic } from '../../domain/logic/userCard/current-status-game-logic.js';
import { makeGetOwnUserCardsLogic } from '../../domain/logic/userCard/get-own-user-cards-logic.js';
import { makeGameHistoryLogic } from '../../domain/logic/userCard/game-history-logic.js';
import { makeJoinPlayerToTheGameLogic } from '../../domain/logic/userCard/join-player-to-the-game-logic.js';

// Controladores
import { makePlayOrDrawACardController, makeCreateUserCardController, makePlayACardController, makeDrawACardFromDeckController, makeChallengeAnotherPlayerController, makeSayUNOController, makeVerifyGameOverController, makeNextTurnController } from "../controllers/user-card-controller.js";
import { makePlaySkipCardController, makePlayReverseCardController, makeDrawCardController, makeCurrentStatusGameController, makeGetOwnUserCardsController, makeGameHistoryController, makeJoinPlayerToTheGameController } from '../controllers/user-card-controller.js';
import { incrementCurrentPlayerIndex } from '../../infrastructure/services/game-rule-db-service.js';
import { getPlayersByIdPlayerGameManager } from '../../infrastructure/services/player-game-manager-service-db.js';
import { getGameRuleByIdDB, patchCurrentPlayerGameRule } from '../../infrastructure/services/game-rule-db-service.js';

const userCardRoutes = Router();
const playACardLogic = makePlayACardLogic({ getCardByIdDB, getTopDiscardedCardDB, getUserByUserNameDB, getUserCardsByUserAndRuleDB, getCardsByIdDB, addTurnHistoryDB, deleteUserCardByIdDB, createDiscardPileDB });
const drawACardFromDeckLogic = makeDrawACardFromDeckLogic({ getUserByUserNameDB, getAllCardsDB, getAllDiscardedCardsDB, getUserCardsByIdGameRule, addTurnHistoryDB, addCardToPlayerHand, getUserCardsByUserAndRuleDB,getTopDiscardedCardDB, getCardByIdDB });
const createUserCardLogic = makeCreateUserCardLogic({ getUserByUserNameDB, getAllCardsDB, createUserCardDB, createDiscardPileDB });
const sayUNOLogic = makeSayUNOLogic({ getUserCardsByIdGameRule, getUserByUserNameDB, addTurnHistoryDB, getTurnHistoryByActionDB, getUserByIdDB });
const challengeAnotherPlayerLogic = makeChallengeAnotherPlayerLogic({ getUserByUserNameDB, getUserCardsByUserAndRuleDB, getTurnHistoryByActionDB, getAllCardsDB, getAllDiscardedCardsDB, getUserCardsByIdGameRule, addCardToPlayerHand, incrementCurrentPlayerIndex, getPlayersByIdPlayerGameManager, getGameRuleByIdDB, patchCurrentPlayerGameRule });
const playOrDrawACardLogic = makePlayOrDrawACardLogic({ getUserByUserNameDB, getCardByIdDB, getCardsByIdDB,  getUserCardsByUserAndRuleDB, getTopDiscardedCardDB, deleteUserCardByIdDB, addTurnHistoryDB, createDiscardPileDB, getAllCardsDB, getAllCardsDB, getUserCardsByIdGameRule, getAllDiscardedCardsDB, addCardToPlayerHand });
const verifyGameOverLogic = makeVerifyGameOverLogic({ getUserByUserNameDB, getUserCardsByUserAndRuleDB, getUserCardsByIdGameRule });
const nextTurnLogic = makeNextTurnLogic();
const playSkipCardLogic = makePlaySkipCardLogic({ getCardByColorAndValueDB, getUserByUserNameDB, getUserCardsByUserAndRuleDB });
const playReverseCardLogic = makePlayReverseCardLogic({ getCardByColorAndValueDB, getUserByUserNameDB, getUserCardsByUserAndRuleDB });
const drawCardLogic = makeDrawCardLogic();
const currentStatusGameLogic = makeCurrentStatusGameLogic({ getTopDiscardedCardDB, getGameRuleByIdDB, getUserCardsByIdGameRule, getUserByIdDB, getCardByIdDB, getTurnHistoryByIdGameRule  });
const getOwnUserCardsLogic = makeGetOwnUserCardsLogic({ getUserByUserNameDB, getUserCardsByUserAndRuleDB, getCardByIdDB, getUserByIdDB });
const gameHistoryLogic = makeGameHistoryLogic({ getTurnHistoryByIdGameRule, getUserByIdDB });
const joinPlayerToTheGameLogic = makeJoinPlayerToTheGameLogic({});

const playACardController = makePlayACardController({ playACardLogic });
const drawACardFromDeckController = makeDrawACardFromDeckController({ drawACardFromDeckLogic });
const createUserCardController = makeCreateUserCardController({ createUserCardLogic });
const sayUnoController = makeSayUNOController({ sayUNOLogic });
const challengeAnotherPlayerController = makeChallengeAnotherPlayerController({ challengeAnotherPlayerLogic });
const playOrDrawACardController = makePlayOrDrawACardController({ playOrDrawACardLogic });
const verifyGameOverController = makeVerifyGameOverController({ verifyGameOverLogic });
const nextTurnController = makeNextTurnController({ nextTurnLogic });
const playSkipCardController = makePlaySkipCardController({ playSkipCardLogic });
const playReverseCardController = makePlayReverseCardController({ playReverseCardLogic });
const drawCardController = makeDrawCardController({ drawCardLogic });
const currentStatusGameController = makeCurrentStatusGameController({ currentStatusGameLogic });
const getOwnUserCardsController = makeGetOwnUserCardsController({ getOwnUserCardsLogic });
const gameHistoryController = makeGameHistoryController({ gameHistoryLogic });
const joinPlayerToTheGameController = makeJoinPlayerToTheGameController({ joinPlayerToTheGameLogic });

userCardRoutes.post('/user-card' ,createUserCardController);
userCardRoutes.post('/play-card', playACardController);
userCardRoutes.post('/draw-card', drawACardFromDeckController);
userCardRoutes.post('/say-uno', sayUnoController);
userCardRoutes.post('/challenge-uno', challengeAnotherPlayerController);
userCardRoutes.post('/end-turn', playOrDrawACardController);
userCardRoutes.post('/end-game', verifyGameOverController);
userCardRoutes.post('/play-card/next-turn', nextTurnController)
userCardRoutes.post('/play-card/skip-card', playSkipCardController);
userCardRoutes.post('/play-card/reverse-card', playReverseCardController);
userCardRoutes.post('/play-card/draw-card', drawCardController)
userCardRoutes.post('/current-status', currentStatusGameController);
userCardRoutes.post('/own-cards', getOwnUserCardsController);
userCardRoutes.post('/game-history', gameHistoryController);
userCardRoutes.post('/join-user', joinPlayerToTheGameController);

export default userCardRoutes;