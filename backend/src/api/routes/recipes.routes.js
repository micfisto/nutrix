import {Router} from 'express';
import {recipeService} from '../../services/RecipeService.js';
import {asyncHandler} from '../../infrastructure/middlewares/asyncHandler.js';

export const recipesRouter = Router();

recipesRouter.get('/', asyncHandler(async (req, res) => {
    const recipes = await recipeService.getAllRecipes();
    res.json({success: true, data: recipes});
}));

recipesRouter.get('/:id', asyncHandler(async (req, res) => {
    const recipe = await recipeService.getRecipeById(req.params.id);
    res.json({success: true, data: recipe});
}));

recipesRouter.post('/', asyncHandler(async (req, res) => {
    const {title, description, servings, ingredients, instructions, tags} = req.body || {};
    const recipe = await recipeService.createRecipe({title, description, servings, ingredients, instructions, tags});
    res.status(201).json({success: true, data: recipe});
}));

recipesRouter.put('/:id', asyncHandler(async (req, res) => {
    const {title, description, servings, instructions, tags} = req.body || {};
    const recipe = await recipeService.updateRecipe({id: req.params.id, title, description, servings, instructions, tags});
    res.json({success: true, data: recipe});
}));

recipesRouter.delete('/:id', asyncHandler(async (req, res) => {
    const recipe = await recipeService.deleteRecipe(req.params.id);
    res.json({success: true, data: recipe});
}));

recipesRouter.post('/:id/ingredients', asyncHandler(async (req, res) => {
    const {ingredientId, amount, amountInGrams, unit} = req.body || {};
    const recipe = await recipeService.addIngredientToRecipe({
        recipeId: req.params.id,
        ingredientId,
        amount,
        amountInGrams,
        unit,
    });
    res.json({success: true, data: recipe});
}));

recipesRouter.delete('/:id/ingredients/:ingredientId', asyncHandler(async (req, res) => {
    const recipe = await recipeService.removeIngredientFromRecipe({
        recipeId: req.params.id,
        ingredientId: req.params.ingredientId,
    });
    res.json({success: true, data: recipe});
}));
