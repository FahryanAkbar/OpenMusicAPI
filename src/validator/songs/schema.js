const Joi = require('joi');

const validatePostSongPayload = (payload) => {
    const schema = Joi.object({
        title: Joi.string().required(),
        year: Joi.number().integer().required(),
        genre: Joi.string().required(),
        performer: Joi.string().required(),
        duration: Joi.number(),
        albumId: Joi.string(),
    }).unknown(false);

    return schema.validate(payload, { abortEarly: false });
};

const validatePutSongByIdPayload = (payload) => {
    const schema = Joi.object({
        title: Joi.string().required(),
        year: Joi.number().required(),
        genre: Joi.string().required(),
        performer: Joi.string().required(),
        duration: Joi.number(),
        albumId: Joi.string()
    });

    return schema.validate(payload);
}

const validateSongId = (id) => {
    const schema = Joi.object({
        id: Joi.string().required(),
    });

    return schema.validate(id);
}

module.exports = { 
    validatePostSongPayload,
    validatePutSongByIdPayload,
    validateSongId
 };