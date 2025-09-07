import request from 'supertest';
import app from '../../../src/server.js';
import { sequelize } from '../../../src/infrastructure/database/sequelize.js';
import gameModel from '../../../src/infrastructure/models/game-model.js';

describe('E2E - Game Routes', () => {

  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('POST /api/game', () => {

    it('should create a new game with valid data', async () => {
      const newGame = {
        name: 'Super Mario',
        description: 'A fun platformer game',
        gender: 'Adventure',
        platform: 'Nintendo Switch'
      };

      const response = await request(app)
        .post('/api/game')
        .send(newGame)
        .expect(201);

      expect(response.body).toHaveProperty('idGame');
      expect(response.body.name).toBe(newGame.name);
      expect(response.body.description).toBe(newGame.description);
      expect(response.body.gender).toBe(newGame.gender);
      expect(response.body.platform).toBe(newGame.platform);

      const gameInDb = await gameModel.findByPk(response.body.idGame);
      expect(gameInDb).not.toBeNull();
      expect(gameInDb.name).toBe(newGame.name);
    });

    it('should return an error if required fields are missing', async () => {
      const invalidGame = {
        description: 'Missing required fields',
      };
    
      const response = await request(app)
        .post('/api/game')
        .send(invalidGame)
        .expect(400); 
      expect(response.body).toHaveProperty('error'); 
      expect(response.body.error).toMatch("Missing required fields");
    });
    

  });

});
