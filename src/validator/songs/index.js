const {
    validatePostSongPayload,
    validatePutSongByIdPayload,
    validateSongId
} = require('./schema');
const InvariantError = require('../../exceptions/InvariantError');

const SongsValidator = {
    validatePostSongPayload: (payload) => {
        const { error } = validatePostSongPayload(payload);
        if (error) {
            throw new InvariantError(error.message);
        }
    },

    validatePutSongByIdPayload: (payload) => {
        const { error } = validatePutSongByIdPayload(payload);
        if (error) {
            throw new InvariantError(error.message);
        }
    },
    
    validateSongId: (id) => {
        const { error } = validateSongId(id);
        if (error) {
            throw new InvariantError(error.message);
        }
    }
};

module.exports = SongsValidator;