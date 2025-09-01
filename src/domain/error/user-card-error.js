export const ThereAreNotSuficientCards = (value) => ({
  type: 'ThereAreNotSuficientCards',
  message: `There are not sufficient cards for the value`,
  value,
  status: 400
});
