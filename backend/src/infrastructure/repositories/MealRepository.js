import {InMemoryMealRepository} from "./InMemoryRepositories/InMemoryMealRepository.js";
import {OrmMealRepository} from "./OrmRepositories/OrmMealRepository.js";
import {prisma} from "../orm/PrismaClient.js";

const driver = process.env.DB_DRIVER || 'memory';

let mealRepository;

if (driver === 'memory') {
    mealRepository = new InMemoryMealRepository();
} else if (driver === 'orm') {
    mealRepository = new OrmMealRepository(prisma);
} else {
    throw new Error(`Неизвестный DB_DRIVER: ${driver}`);
}

export {mealRepository};
