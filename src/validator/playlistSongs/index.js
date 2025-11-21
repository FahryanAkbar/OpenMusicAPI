const { playlistSongPayloadSchema } = require('./schema');
const InvariantError = require('../../exceptions/InvariantError');

const PlaylistsSongsValidator = {

    validatePlaylistSongPayload: (payload) => {
        const validationResult = playlistSongPayloadSchema(payload);
        
        if (validationResult.error) {
            throw new InvariantError(validationResult.error.message);
        }
    },
};

module.exports = PlaylistsSongsValidator;