const { 
    validatePostAlbumPayload, 
    validatePutAlbumByIdPayload,
    validateAlbumId
} = require('./schema');
const InvariantError = require('../../exceptions/InvariantError');

const AlbumsValidator = {
    validatePostAlbumPayload: (payload) => {
        const { error } = validatePostAlbumPayload(payload);
        if (error) {
            throw new InvariantError(error.message);
        }
    },

    validatePutAlbumByIdPayload: (payload) => {
        const { error } = validatePutAlbumByIdPayload(payload);
        if (error) {
            throw new InvariantError(error.message);
        }
    },

    validateAlbumId: (id) => {
        const { error } = validateAlbumId(id);
        if (error) {
            throw new InvariantError(error.message);
        }
    },

};

module.exports = AlbumsValidator;