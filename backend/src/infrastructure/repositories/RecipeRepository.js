import {InMemoryRecipeRepository} from "./InMemoryRepositories/InMemoryRecipeRepository.js";
import {OrmRecipeRepository} from "./OrmRepositories/OrmRecipeRepository.js";
import {prisma} from "../orm/PrismaClient.js";

const driver = process.env.DB_DRIVER || 'memory';

let recipeRepository;

if (driver === 'memory') {
    recipeRepository = new InMemoryRecipeRepository();
} else if (driver === 'orm') {
    recipeRepository = new OrmRecipeRepository(prisma);
} else {
    throw new Error(`Неизвестный DB_DRIVER: ${driver}`);
}

export {recipeRepository};
