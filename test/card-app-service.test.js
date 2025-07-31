import { jest } from '@jest/globals';

// vamos a mockear el modulo de `card-service.js` en `infrastructure/services/`
// mockear es reemplazar la implementación real de un módulo por una versión falsa o simulada
jest.unstable_mockModule('../src/infrastructure/services/card-service.js', () => ({
  createCardDB: jest.fn(),
  getCardByIdDB: jest.fn(),
  updateCardById: jest.fn(),
  deleteCardById: jest.fn()
}));

// importaciones dinamicas para evitar problemas de importación circular
const { createCard } = await import('../src/domain/logic/card-logic.js');
const { createCardDB } = await import('../src/infrastructure/services/card-service.js');
// error en test
describe('createCard', () => {
  it('debe lanzar error si faltan datos', async () => {
    const dataIncompleta = { color: 'rojo', value: '5' };

    await expect(createCard(dataIncompleta)).rejects.toEqual({
      status: 400,
      message: 'Missing required card data',
    });
  });

  it('debe llamar a createCardDB si los datos están completos', async () => {
    // Datos completos para la CreateCard (Domain/Logic)
    const dataCompleta = { color: 'azul', value: '10', idGameManager: 1 };
    // Preparamos el mock de createCardDB (infrastructure/services/)
    const resultadoMock = { idCard: 123, ...dataCompleta };

    // esto es lo que devuelve createCardDB cuando se llama
    createCardDB.mockResolvedValue(resultadoMock);

    // esto es lo que se espera que se llame
    const result = await createCard(dataCompleta);

    // Verifica que createCardDB haya sido llamado con los datos correctos
    expect(createCardDB).toHaveBeenCalledWith(dataCompleta);
    // Verifica que el resultado sea el esperado
    expect(result).toEqual(resultadoMock);
  });
});
