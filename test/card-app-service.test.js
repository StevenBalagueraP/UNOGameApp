import { jest } from '@jest/globals';

// Mocks: debes incluir todos los métodos exportados que el archivo real exporta
jest.unstable_mockModule('../src/infrastructure/services/card-service.js', () => ({
  createCardDB: jest.fn(),
  getCardByIdDB: jest.fn(),
  updateCardById: jest.fn(),
  deleteCardById: jest.fn()
}));

// Luego de declarar el mock, ahora sí puedes importar
const { createCard } = await import('../src/domain/logic/card-logic.js');
const {
  createCardDB
} = await import('../src/infrastructure/services/card-service.js');

// Solo probamos `createCard` por ahora
describe('createCard', () => {
  it('debe lanzar error si faltan datos', async () => {
    const dataIncompleta = { color: 'rojo', value: '5' };

    await expect(createCard(dataIncompleta)).rejects.toEqual({
      status: 400,
      message: 'Missing required card data',
    });
  });

  it('debe llamar a createCardDB si los datos están completos', async () => {
    const dataCompleta = { color: 'azul', value: '10', idGameManager: 1 };
    const resultadoMock = { idCard: 123, ...dataCompleta };

    createCardDB.mockResolvedValue(resultadoMock);

    const result = await createCard(dataCompleta);

    expect(createCardDB).toHaveBeenCalledWith(dataCompleta);
    expect(result).toEqual(resultadoMock);
  });
});
