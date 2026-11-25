import {AnalyticsEvent} from '../../domain/entities/AnalyticsEvent.js';

export class AnalyticsEventMapper {
    static toDomain(raw) {
        if (!raw) return null;

        return AnalyticsEvent.restore({
            id: raw.id,
            type: raw.type,
            data: raw.data ?? null,
            userId: raw.userId ?? raw.user_id ?? null,
            sessionId: raw.sessionId ?? raw.session_id ?? null,
            createdAt: raw.createdAt ?? raw.created_at,
        });
    }

    static toPersistence(event) {
        return {
            id: event.id,
            type: event.type,
            data: event.data,
            userId: event.userId,
            sessionId: event.sessionId,
            createdAt: event.createdAt,
        };
    }
}
