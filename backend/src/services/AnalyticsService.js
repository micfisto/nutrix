import {analyticsEventRepository} from '../infrastructure/repositories/AnalyticsEventRepository.js';
import {AnalyticsEvent} from '../domain/entities/AnalyticsEvent.js';

const MAX_EVENTS_PER_REQUEST = 50;
const MAX_DATA_SIZE = 8000;

export class AnalyticsService {

    async recordEvents(events, userId = null) {
        const list = Array.isArray(events) ? events : [events];
        const valid = list
            .filter((e) => e && typeof e.type === 'string' && e.type.trim())
            .slice(0, MAX_EVENTS_PER_REQUEST);

        const entities = valid.map((e) => AnalyticsEvent.create({
            type: e.type,
            data: this.#sanitizeData(e.data),
            userId: e.userId || userId,
            sessionId: e.sessionId,
        }));

        for (const entity of entities) {
            await analyticsEventRepository.save(entity);
        }

        return entities.length;
    }

    async getEvents() {
        const events = await analyticsEventRepository.findAll();
        return events.map((e) => e.toJSON());
    }

    #sanitizeData(data) {
        if (!data || typeof data !== 'object') return null;
        try {
            const json = JSON.stringify(data);
            if (json.length > MAX_DATA_SIZE) return null;
            return data;
        } catch {
            return null;
        }
    }
}

export const analyticsService = new AnalyticsService();
