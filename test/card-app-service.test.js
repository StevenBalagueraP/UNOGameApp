import { jest } from '@jest/globals';
import { makeCreateCardLogic } from '../src/domain/logic/card-logic.js'; // Ajusta la ruta si es diferente

describe('createCardLogic', () => {
  let mockCreateCardDB;
  let createCardLogic;

  beforeEach(() => {
    // Creamos un mock de la dependencia
    mockCreateCardDB = jest.fn();
    // Inyectamos el mock en la lógica
    createCardLogic = makeCreateCardLogic({ createCardDB: mockCreateCardDB });
  });

  it('debe lanzar error si faltan datos', async () => {
    const dataIncompleta = { color: 'rojo', value: '5' };

    await expect(createCardLogic(dataIncompleta)).rejects.toEqual({
      status: 400,
      message: 'Missing required card data',
    });
  });

  it('debe llamar a createCardDB si los datos están completos', async () => {
    const dataCompleta = { color: 'azul', value: '10', idGameManager: 1 };
    const resultadoEsperado = { idCard: 123, ...dataCompleta };

    mockCreateCardDB.mockResolvedValue(resultadoEsperado);

    const result = await createCardLogic(dataCompleta);

    expect(mockCreateCardDB).toHaveBeenCalledWith(dataCompleta);
    expect(result).toEqual(resultadoEsperado);
  });
});
