const Joi = require('joi');

const validatePostAlbumPayload = (payload) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        year: Joi.number().integer().required(),
    });

    return schema.validate(payload);
};

const validatePutAlbumByIdPayload = (payload) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        year: Joi.number().integer().required(),
    });

    return schema.validate(payload);
};

const validateAlbumId = (id) => {
    const schema = Joi.object({
        id: Joi.string().required(),
    });

    return schema.validate(id);
};

module.exports = { 
    validatePostAlbumPayload, 
    validatePutAlbumByIdPayload,
    validateAlbumId
};