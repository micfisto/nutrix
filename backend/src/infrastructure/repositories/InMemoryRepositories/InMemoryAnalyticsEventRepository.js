import {AnalyticsEventMapper} from "../../mappers/AnalyticsEventMapper.js";

export class InMemoryAnalyticsEventRepository {
    #events = [];

    async save(event) {
        const data = AnalyticsEventMapper.toPersistence(event);
        this.#events.push(data);
    }

    async findAll() {
        return this.#events.map(raw => AnalyticsEventMapper.toDomain(raw));
    }
}
