import express from 'express';
import dotenv from 'dotenv';
import gameRoutes from './presentation/routes/game-route.js';
import playerRoutes from './presentation/routes/player-route.js';
import gameManagerRoutes from './presentation/routes/game-manager-route.js';
import cardRoutes from './presentation/routes/card-route.js';
import scoreRoutes from './presentation/routes/score-route.js';
import userRoutes from './presentation/routes/user-route.js';
import gameRuleRoutes from './presentation/routes/game-rule-route.js';
import playerGameManagerRoutes from './presentation/routes/player-game-manager-route.js';
import discardPileRoutes from './presentation/routes/discard-pile-route.js'
import errorHandler from './presentation/middlewares/error-handler.js';
import { createCacheMiddleware } from './presentation/middlewares/cacheMiddleware.js';
import { cacheLRUMiddleware } from './presentation/middlewares/cacheLRUMiddleware.js';

dotenv.config();

import { connectToDatabase } from './infrastructure/database/connect-database.js';

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(errorHandler);
/*
const cacheConfig = {
  max: 50,
  maxAge: 30000 // 30 segundos
};*/

//app.use(createCacheMiddleware(cacheConfig));
app.use(cacheLRUMiddleware);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api', gameRoutes);
app.use('/api', playerRoutes);
app.use('/api', gameManagerRoutes);
app.use('/api', cardRoutes);
app.use('/api', scoreRoutes);
app.use('/api', userRoutes);
app.use('/api', gameRuleRoutes);
app.use('/api', playerGameManagerRoutes);
app.use('/api', discardPileRoutes);


try {
  await connectToDatabase();

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1); 
}
