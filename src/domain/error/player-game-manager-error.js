export const GameCannotBeStartedError = (value) => ({
    type: 'PlayerGameManagerError',
    message: "Game cannot be started",
    value,
    status: 403
});

export const PlayerCannotLeaveGameError = (value) => ({
    type: 'PlayerGameManagerError',
    message: "Player cannot leave the game",
    value,
    status: 403
});

export const GameCannotBeFinishedError = (value) => ({
    type: 'PlayerGameManagerError',
    message: "Game cannot be finished",
    value,
    status: 403
});

export const ThereAreNoPlayersError = (value) => ({
    type: 'PlayerGameManagerError',
    message: "There are no players in this game",
    value,
    status: 403
});