import {InMemoryIngredientRepository} from "./InMemoryRepositories/InMemoryIngredientRepository.js";
import {OrmIngredientRepository} from "./OrmRepositories/OrmIngredientRepository.js";
import {prisma} from "../orm/PrismaClient.js";

const driver = process.env.DB_DRIVER || 'memory';

let ingredientRepository;

if (driver === 'memory') {
    ingredientRepository = new InMemoryIngredientRepository();
} else if (driver === 'orm') {
    ingredientRepository = new OrmIngredientRepository(prisma);
} else {
    throw new Error(`Неизвестный DB_DRIVER: ${driver}`);
}

export {ingredientRepository};
