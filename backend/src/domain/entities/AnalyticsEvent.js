import {DomainError} from '../errors/DomainError.js';
import {Validator} from '../helpers/Validator.js';

export class AnalyticsEvent {
    #id;
    #type;
    #data;
    #userId;
    #sessionId;
    #createdAt;

    static TYPE_MAX_LENGTH = 100;

    constructor(id, type, data = null, userId = null, sessionId = null, createdAt = null) {
        this.#id = id || crypto.randomUUID();
        this.#type = this.#validateType(type);
        this.#data = data && typeof data === 'object' ? data : null;
        this.#userId = userId || null;
        this.#sessionId = sessionId || null;
        this.#createdAt = createdAt ? new Date(createdAt) : new Date();
    }

    static create({type, data = null, userId = null, sessionId = null}) {
        return new AnalyticsEvent(null, type, data, userId, sessionId);
    }

    static restore({id, type, data = null, userId = null, sessionId = null, createdAt = null}) {
        if (!id) throw new DomainError('ANALYTICS_EVENT_ID_REQUIRED');
        return new AnalyticsEvent(id, type, data, userId, sessionId, createdAt);
    }

    get id() {
        return this.#id;
    }

    get type() {
        return this.#type;
    }

    get data() {
        return this.#data;
    }

    get userId() {
        return this.#userId;
    }

    get sessionId() {
        return this.#sessionId;
    }

    get createdAt() {
        return new Date(this.#createdAt);
    }

    #validateType(type) {
        return Validator.string(type, {
            emptyError: 'ANALYTICS_EVENT_TYPE_EMPTY',
            minLength: 1,
            maxLength: AnalyticsEvent.TYPE_MAX_LENGTH,
            longError: 'ANALYTICS_EVENT_TYPE_TOO_LONG',
            collapseSpaces: true,
        });
    }

    toJSON() {
        return {
            id: this.#id,
            type: this.#type,
            data: this.#data,
            userId: this.#userId,
            sessionId: this.#sessionId,
            createdAt: this.#createdAt,
        };
    }
}
