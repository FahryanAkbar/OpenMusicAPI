const Joi = require('joi');

const validateCollaborationPayload = (payload) => {
    const schema = Joi.object({
        playlistId: Joi.string().required(),
        userId: Joi.string().required(),
    });

    return schema.validate(payload);
};

module.exports = { validateCollaborationPayload };