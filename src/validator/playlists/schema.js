const Joi = require('joi');

const PlaylistPayloadSchema = (payload) => {
    const schema = Joi.object({
        name: Joi.string().required(),
    });

    return schema.validate(payload);
};

module.exports = { PlaylistPayloadSchema };