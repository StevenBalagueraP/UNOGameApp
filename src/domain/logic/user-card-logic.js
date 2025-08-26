import { CredentialError } from "../error/credential-errors.js";
import { NotFoundError } from "../error/general-errors.js";
import { ThereAreNotSuficientCards } from "../error/user-card-error.js";
import { Either } from "../utils/monad-logic.js";
import { validateData } from "../utils/validate-data.js";
import { IsNotInUserHand } from "../error/user-card-errors.js";
import { ServerError } from "../error/general-errors.js";
import { USER_CARD_REQUIRED_FIELDS, USER_CARD_PLAYED_REQUIRED_FIELDS } from "../utils/constants/required-fields.js";

export function makeCreateUserCardLogic({ 
  getUserByUserNameDB, 
  getAllCardsDB, 
  createUserCardDB, 
  createDiscardPileDB 
}) {
  return async function createUserCardLogic(data) {
    if (!validateData(data, USER_CARD_REQUIRED_FIELDS)) {
      return Either.Left(CredentialError(data));
    }

    const { players, cardsPerPlayer, idGameRule } = data;
    const userIds = [];
    const usernames = [];

    // 1. Validar usuarios
    for (const username of players) {
      const user = await getUserByUserNameDB(username);
      if (!user) return Either.Left(NotFoundError("User", { username }));
      userIds.push(user.idUser);
      usernames.push(user.userName);
    }

    // 2. Obtener todas las cartas
    const cards = await getAllCardsDB();

    // 3. Construir el deck con repeticiones
    const deck = [];
    for (const card of cards) {
      const repeats = card.color === "Wild" ? 4 : 2;
      for (let i = 0; i < repeats; i++) {
        deck.push(card);
      }
    }

    // Aux: sacar una carta aleatoria del deck
    function drawRandomCard(deck) {
      const index = Math.floor(Math.random() * deck.length);
      const card = deck[index];
      deck.splice(index, 1);
      return card;
    }

    // 4. Repartir cartas y guardar en DB
    const playerCardsById = {}; 
    for (let i = 0; i < userIds.length; i++) {
      const userId = userIds[i];
      playerCardsById[userId] = [];
      for (let j = 0; j < cardsPerPlayer; j++) {
        if (deck.length === 0) return Either.Left(ThereAreNotSuficientCards());

        const card = drawRandomCard(deck);

        const userCardData = { 
          idUser: userId, 
          idGameRule, 
          idCard: card.idCard 
        };

        playerCardsById[userId].push({ 
          ...userCardData, 
          card: `${card.color} ${card.value}` 
        });

        await createUserCardDB(userCardData);
      }
    }

    // 5. Construir respuesta usando usernames
    const playerCardsByUsername = {};
    for (let i = 0; i < userIds.length; i++) {
      const userId = userIds[i];
      const username = usernames[i];
      playerCardsByUsername[username] = playerCardsById[userId].map(c => c.card);
    }

    // 6. Escoger la primera carta de la pila de descartes
    let discardCard = null;
    if (deck.length > 0) {
      discardCard = drawRandomCard(deck);
    }
    if (!discardCard) return Either.Left(ThereAreNotSuficientCards());

    // El "System" pone la carta inicial
    const systemUser = await getUserByUserNameDB("System");
    await createDiscardPileDB({
      idGameRule,
      idUser: systemUser.idUser,
      idCard: discardCard.idCard
    });

    // 7. Respuesta final
    return Either.Right({
      message: "Cards dealt successfully",
      players: playerCardsByUsername,
      discardPile: `${discardCard.color} ${discardCard.value}`
    });
  };
}

export function makePlayACardLogic({ 
  getCardByIdDB, 
  getTopDiscardedCardDB, 
  getUserByUserNameDB, 
  getUserCardsByUserAndRuleDB, 
  getCardsByIdDB, 
  addTurnHistoryDB, 
  deleteUserCardByIdDB, 
  createDiscardPileDB 
}) {
  return async function playACardLogic(data) {
    if (!validateData(data, USER_CARD_PLAYED_REQUIRED_FIELDS)) {
      return Either.Left(CredentialError(data));
    }

    const { player, cardPlayed, idGameRule } = data;

    // 1. Carta en la pila de descartes
    const getDiscardedCard = await getTopDiscardedCardDB(idGameRule);
    if (!getDiscardedCard) {
      return Either.Left(NotFoundError("Discarded Card", idGameRule));
    }

    const cardDiscarded = await getCardByIdDB(getDiscardedCard.idCard);
    if (!cardDiscarded) {
      return Either.Left(NotFoundError("Card", getDiscardedCard.idCard));
    }

    // 2. Parsear carta jugada ("Green 7" → color="Green", value="7")
    const [playedColor, ...playedValueParts] = cardPlayed.split(" ");
    const playedValue = playedValueParts.join(" ");

    // 3. Validar usuario
    const user = await getUserByUserNameDB(player);
    if (!user) {
      return Either.Left(NotFoundError("User", player));
    }

    // 4. Buscar cartas en mano del usuario (con idUser + idGameRule)
    const userCards = await getUserCardsByUserAndRuleDB(user.idUser, idGameRule);
    if (!userCards || userCards.length === 0) {
      return Either.Left(IsNotInUserHand(cardPlayed));
    }

    const idCards = userCards.map(c => c.idCard);
    const cards = await getCardsByIdDB(idCards);

    // 5. Buscar si la carta jugada existe en su mano
    const card = cards.find(c => c.color === playedColor && c.value === playedValue);
    if (!card) {
      return Either.Left(IsNotInUserHand(cardPlayed));
    }

    const idUser = user.idUser;
    const idCard = card.idCard;

    // 6. Registrar turno en el historial
    const addTurnInHistory = await addTurnHistoryDB({
      idCard, idUser, idGameRule, action: `Played ${cardPlayed}`
    });
    if (!addTurnInHistory){
      return Either.Left(ServerError("Turn History", {idCard, idUser, idGameRule, action: `Played ${cardPlayed}`}));
    }

    // 7. Eliminar carta de la mano (ahora con idUser + idGameRule)
    const deleteUserCard = await deleteUserCardByIdDB({ idUser, idGameRule, idCard });
    if (!deleteUserCard) {
      return Either.Left(ServerError("User Card", { idUser, idGameRule, idCard }));
    }

    // 8. Agregar carta a la pila de descartes
    const addCardInDiscardPile = await createDiscardPileDB({ idGameRule, idUser, idCard });
    if (!addCardInDiscardPile) {
      return Either.Left(ServerError("Discard Pile", { idGameRule, idUser, idCard }));
    }

    // 9. Validar jugada
    const isWild = playedColor === "Wild";
    const matchesColor = playedColor === cardDiscarded.color;
    const matchesValue = playedValue === cardDiscarded.value;
    
    if (!(isWild || matchesColor || matchesValue)) {
      return Either.Left({
        message: "Invalid card. Please play a card that matches the top card on the discard pile."
      });
    }

    return Either.Right({
      message: "Card played successfully.",
      playedCard: cardPlayed,
      topCard: `${cardDiscarded.color} ${cardDiscarded.value}`,
    });
  };
}

export function makeDrawACardFromDeckLogic(getUserByUserNameDB, getCardByIdDB, getUserCardByIdPlayerGameManagerDB, getAllCardsDB, getAllDiscardedCardsDB, ){
    return async function drawACardFromDeckLogic(data) {
        if (!validateData(data, ["player"])) {
            return Either.Left(CredentialError(data));
        }
        return Either.Right(
            {
              message: "Maria drew a card from the deck.",
              cardDrawn: "Green 8" })
    };
}

export function makeSayUnoLogic() {
    return async function sayUnoLogic(data) {
      if (!validateData(data, ["player", "action"])) {
        return Either.Left(CredentialError(data));
      }
  
      if (data.action !== "Say UNO") {
        return Either.Left({
          status: 400,
          message: "Invalid action. You must say 'UNO'.",
          value: data.action
        });
      }
  
      return Either.Right({
        message: `${data.player} said UNO! 🎉`,
        status: "UNO acknowledged"
      });
    };
  }

export function makeChallengeUnoLogic() {
    return async function challengeUnoLogic(data) {
      if (!validateData(data, ["challenger", "challengedPlayer"])) {
        return Either.Left(CredentialError(data));
      }
      return Either.Right({
        message: `${data.challenger} challenged ${data.challengedPlayer} for not saying UNO! 🚨`,
        penalty: `${data.challengedPlayer} must draw 2 cards.`
      });
    };
  }

export function makeEndTurnLogic() {
    return async function endTurnLogic(data) {
      if (!validateData(data, ["player", "action"])) {
        return Either.Left(CredentialError(data));
      }
  
      if (data.action === "play-card") {
        if (!validateData(data, ["card"])) {
          return Either.Left({
            status: 400,
            message: "Card is required when action is play-card.",
            value: data
          });
        }
  
        return Either.Right({
          message: `${data.player} played ${data.card}.`,
          turnStatus: "Turn ended"
        });
      }
  
      if (data.action === "draw-card") {
        return Either.Right({
          message: `${data.player} drew a card from the deck.`,
          turnStatus: "Turn ended"
        });
      }
  
      return Either.Left({
        status: 400,
        message: "Invalid action. Must be 'play-card' or 'draw-card'.",
        value: data.action
      });
    };
  }

export function makeEndGameLogic() {
    return async function endGameLogic(data) {
      const winner = Object.keys(data.players).find(
        (player) => data.players[player] === 0
      );
  
      if (!winner) {
        return Either.Right({
          message: "The game is still ongoing.",
          scores: data.players
        });
      }
  
      return Either.Right({
        message: `${winner} has won the game!`,
        scores: data.players
      });
    };
  }
  
  export function makeGetGameStatusLogic() {
    return async function getGameStatusLogic(data) {
      return Either.Right({
        currentPlayer: "Player1",
        topCard: "Green 7",
        hands: {
          "Player1": ["Red 3", "Blue Skip", "Green 7"],
          "Player2": ["Yellow Reverse", "Red 5", "Blue Draw Two"],
          "Player3": ["Green Skip", "Wild Draw Four", "Red 1"]
        },
        turnHistory: [
          { player: "Player1", action: "Played Green 7" },
          { player: "Player2", action: "Drew a card" }
        ]
      });
    };
  }
  
export function makeViewOwnCardsLogic(){
    return async function viewOwnCardsLogic(data) {
        return Either.Right({
            player: "Player1",
            hand: ["Red 3", "Blue Skip", "Green 7"]
        });
    }
}

export function makeViewGameHistoryLogic() {
    return async function viewGameHistoryLogic(data) {
        return Either.Right({
            history: [
                { player: "Player1", action: "Played Red 3" },
                { player: "Player2", action: "Drew a card" },
                { player: "Player3", action: "Skipped turn" }
            ]
        });
    }
}

export function makeViewScoresLogic() {
    return async function viewScoresLogic(data) {
        return Either.Right({
            scores: {
                "Player1": 15,
                "Player2": 5,
                "Player3": 10
            }
        });
    }
}

export function makeMultiplayerLogic() {
    return async function multiplayerLogic(data) {
        let players = ["Player1", "Player2", "Player3"]; 
        if (data.action === "join" && data.playerName) {
            players.push(data.playerName);

            return Either.Right({
                message: `${data.playerName} has joined the game.`,
                players
            });
        }

        return Either.Left({
            status: 400,
            message: "Invalid action",
            value: data
        });
    };
}
