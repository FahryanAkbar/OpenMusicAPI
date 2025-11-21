const Joi = require('joi');

const playlistSongPayloadSchema = (payload) => {
    const schema = Joi.object({
        songId: Joi.string().required(),
    });

    return schema.validate(payload);
};

module.exports = { playlistSongPayloadSchema };