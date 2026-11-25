import {InMemoryAnalyticsEventRepository} from "./InMemoryRepositories/InMemoryAnalyticsEventRepository.js";
import {OrmAnalyticsEventRepository} from "./OrmRepositories/OrmAnalyticsEventRepository.js";
import {prisma} from "../orm/PrismaClient.js";

const driver = process.env.DB_DRIVER || 'memory';

let analyticsEventRepository;

if (driver === 'memory') {
    analyticsEventRepository = new InMemoryAnalyticsEventRepository();
} else if (driver === 'orm') {
    analyticsEventRepository = new OrmAnalyticsEventRepository(prisma);
} else {
    throw new Error(`Неизвестный DB_DRIVER: ${driver}`);
}

export {analyticsEventRepository};
