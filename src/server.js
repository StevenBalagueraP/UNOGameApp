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
import userCardRoutes from './presentation/routes/user-card-route.js';
import trackingRoute from './presentation/routes/request-tracking-route.js'; 
import errorHandler from './presentation/middlewares/error-handler.js';
import { trackingMiddleware } from './presentation/middlewares/request-tracking-middleware.js';
// import { cacheLRUMiddleware } from './presentation/middlewares/cacheLRUMiddleware.js';
dotenv.config();

import { connectToDatabase } from './infrastructure/database/connect-database.js';

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(trackingMiddleware);
//app.use(cacheLRUMiddleware)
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
app.use('/api', userCardRoutes);
app.use('/api', trackingRoute);
app.use(errorHandler);

//export default app;

try {
  await connectToDatabase();

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1); 
}
