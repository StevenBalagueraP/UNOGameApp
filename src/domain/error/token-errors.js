export const TokenMissingError = () => ({
    type: 'TokenMissingError',
    message: 'Token is required for this operation',
    status: 401
});