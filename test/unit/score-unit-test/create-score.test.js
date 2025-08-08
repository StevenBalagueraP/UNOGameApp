import { makeCreateScoreLogic } from '../../../src/domain/logic/score-logic.js';
import { jest } from '@jest/globals';

describe('Crear un score historico', () => {
    test('debe retornar 400 si faltan datos requeridos', async () => {
        const createScoreDB = jest.fn();
        const createScoreLogic = makeCreateScoreLogic({ createScoreDB });

        const result = await createScoreLogic({ score: 100, idUser: 1 }); 
        expect(result).toEqual({
            ok: false,
            status: 400,
            message: "Missing required score data"
        });
    });
});

describe('Crear un score historico', () => {
    test('debe crear el score exitosamente', async () => {
        const mockScore = { id: 1, score: 100, idUser: 1, idGameRule: 1 };
        const createScoreDB = jest.fn().mockResolvedValue(mockScore);
        const createScoreLogic = makeCreateScoreLogic({ createScoreDB });

        const result = await createScoreLogic(mockScore);
        expect(result).toEqual({ ok: true, value: mockScore });
        expect(createScoreDB).toHaveBeenCalledWith(mockScore);
    });
});

describe('Crear un score historico', () => {
    test('debe pasar datos correctos al servicio de DB', async () => {
        const createScoreDB = jest.fn().mockResolvedValue({ success: true });
        const createScoreLogic = makeCreateScoreLogic({ createScoreDB });

        const input = { score: 100, idUser: 1, idGameRule: 1 };
        await createScoreLogic(input);

        expect(createScoreDB).toHaveBeenCalledWith(input);
    });
});