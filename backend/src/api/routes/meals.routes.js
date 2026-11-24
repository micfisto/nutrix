import {Router} from 'express';
import {mealService} from '../../services/MealService.js';
import {asyncHandler} from '../../infrastructure/middlewares/asyncHandler.js';

export const mealsRouter = Router();

mealsRouter.get('/', asyncHandler(async (req, res) => {
    const meals = await mealService.getAllMeals();
    res.json({success: true, data: meals});
}));

mealsRouter.get('/:id', asyncHandler(async (req, res) => {
    const meal = await mealService.getMealById(req.params.id);
    res.json({success: true, data: meal});
}));

mealsRouter.post('/', asyncHandler(async (req, res) => {
    const {name, mealType, items} = req.body || {};
    const meal = await mealService.createMeal({name, mealType, items});
    res.status(201).json({success: true, data: meal});
}));

mealsRouter.put('/:id', asyncHandler(async (req, res) => {
    const {name} = req.body || {};
    const meal = await mealService.updateMealName({id: req.params.id, name});
    res.json({success: true, data: meal});
}));

mealsRouter.patch('/:id/type', asyncHandler(async (req, res) => {
    const {mealType} = req.body || {};
    const meal = await mealService.updateMealType({id: req.params.id, mealType});
    res.json({success: true, data: meal});
}));

mealsRouter.post('/:id/recipes', asyncHandler(async (req, res) => {
    const {recipeId, servings} = req.body || {};
    const meal = await mealService.addRecipeToMeal({mealId: req.params.id, recipeId, servings});
    res.json({success: true, data: meal});
}));

mealsRouter.delete('/:id/recipes/:recipeId', asyncHandler(async (req, res) => {
    const meal = await mealService.removeRecipeFromMeal({
        mealId: req.params.id,
        recipeId: req.params.recipeId,
    });
    res.json({success: true, data: meal});
}));

mealsRouter.delete('/:id', asyncHandler(async (req, res) => {
    const meal = await mealService.deleteMeal(req.params.id);
    res.json({success: true, data: meal});
}));
