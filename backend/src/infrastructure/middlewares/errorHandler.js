import {AppError} from '../../domain/errors/AppError.js';
import {InfrastructureError} from '../../domain/errors/InfrastructureError.js';
import {GeneralErrors} from '../../domain/errors/GeneralErrors.js';

const STATUS_BY_CODE = {
    [GeneralErrors.NotFound]: 404,
    [GeneralErrors.AlreadyExists]: 409,
    [GeneralErrors.Unauthorized]: 401,
    [GeneralErrors.Forbidden]: 403,
    [GeneralErrors.InternalError]: 500,
    [GeneralErrors.DatabaseError]: 500,
};

const SUFFIX_RULES = [
    {suffix: '_NOT_FOUND', status: 404},
    {suffix: '_ALREADY_EXISTS', status: 409},
    {suffix: '_EMPTY', status: 400},
    {suffix: '_TOO_SHORT', status: 400},
    {suffix: '_TOO_LONG', status: 400},
    {suffix: '_INVALID', status: 400},
    {suffix: '_REQUIRED', status: 400},
    {suffix: '_IN_FUTURE', status: 400},
    {suffix: '_NOT_ACTIVE', status: 403},
    {suffix: '_CANNOT_BE_DEACTIVATED', status: 409},
    {suffix: '_NOT_RECOVERABLE', status: 409},
    {suffix: '_ALREADY_DELETED', status: 409},
];

function resolveStatus(error) {
    if (error instanceof InfrastructureError) return 500;
    if (STATUS_BY_CODE[error.code]) return STATUS_BY_CODE[error.code];

    for (const rule of SUFFIX_RULES) {
        if (typeof error.code === 'string' && error.code.endsWith(rule.suffix)) {
            return rule.status;
        }
    }

    if (error instanceof AppError) return 400;
    return 500;
}

export function errorHandler(err, req, res, next) {
    const status = resolveStatus(err);
    const isServerError = status >= 500;

    if (isServerError) {
        console.error('[errorHandler]', err);
    }

    const code = err instanceof AppError ? err.code : GeneralErrors.InternalError;

    res.status(status).json({
        success: false,
        error: {
            code,
            message: isServerError ? GeneralErrors.InternalError : code,
        },
    });
}
