export const CredentialError = (value) => ({
    type: 'CredentialError',
    message: 'Missing required fields',
    value,
    status: 400
  });