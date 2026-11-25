import {AnalyticsEventMapper} from "../../mappers/AnalyticsEventMapper.js";
import {InfrastructureError} from "../../../domain/errors/InfrastructureError.js";

export class OrmAnalyticsEventRepository {
    #prisma;

    constructor(prisma) {
        this.#prisma = prisma;
    }

    async save(event) {
        try {
            const data = AnalyticsEventMapper.toPersistence(event);

            await this.#prisma.analyticsEvent.create({data});
        } catch (err) {
            throw new InfrastructureError('DATABASE_SAVE_ERROR', err);
        }
    }

    async findAll() {
        try {
            const rawEvents = await this.#prisma.analyticsEvent.findMany({
                orderBy: {createdAt: 'desc'},
            });
            return rawEvents.map(raw => AnalyticsEventMapper.toDomain(raw));
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }
}
