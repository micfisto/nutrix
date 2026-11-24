import {scrypt, randomBytes, timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';

const scryptAsync = promisify(scrypt);
const KEY_LENGTH = 64;

export async function hashPassword(password) {
    const salt = randomBytes(16).toString('hex');
    const derived = await scryptAsync(password, salt, KEY_LENGTH);
    return `${salt}:${derived.toString('hex')}`;
}

export async function verifyPassword(password, storedHash) {
    if (!storedHash || typeof storedHash !== 'string' || !storedHash.includes(':')) {
        return false;
    }

    const [salt, key] = storedHash.split(':');
    if (!salt || !key) return false;

    try {
        const derived = await scryptAsync(password, salt, KEY_LENGTH);
        const expected = Buffer.from(key, 'hex');
        return expected.length === derived.length && timingSafeEqual(expected, derived);
    } catch {
        return false;
    }
}
