import express from 'express';
import cors from 'cors';
import {authRouter} from './api/routes/auth.routes.js';
import {usersRouter} from './api/routes/users.routes.js';
import {profilesRouter} from './api/routes/profiles.routes.js';
import {recipesRouter} from './api/routes/recipes.routes.js';
import {ingredientsRouter} from './api/routes/ingredients.routes.js';
import {mealsRouter} from './api/routes/meals.routes.js';
import {mealPlansRouter} from './api/routes/mealPlans.routes.js';
import {analyticsRouter} from './api/routes/analytics.routes.js';
import {notFoundHandler} from './infrastructure/middlewares/notFoundHandler.js';
import {errorHandler} from './infrastructure/middlewares/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json({limit: '1mb'}));

app.get('/api/health', (req, res) => {
    res.json({success: true, data: {status: 'ok'}});
});

app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/profiles', profilesRouter);
app.use('/api/recipes', recipesRouter);
app.use('/api/ingredients', ingredientsRouter);
app.use('/api/meals', mealsRouter);
app.use('/api/meal-plans', mealPlansRouter);
app.use('/api/analytics', analyticsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
