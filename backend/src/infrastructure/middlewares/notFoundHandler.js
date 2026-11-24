import {GeneralErrors} from '../../domain/errors/GeneralErrors.js';

export function notFoundHandler(req, res) {
    res.status(404).json({
        success: false,
        error: {
            code: GeneralErrors.NotFound,
            message: GeneralErrors.NotFound,
        },
    });
}
