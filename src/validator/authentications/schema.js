const Joi = require('joi');

const PostAuthenticationPayloadSchema = (payload) => {
    const schema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
    });
    return schema.validate(payload);
}

const PutAuthenticationPayloadSchema = (payload) => {
    const schema = Joi.object({
        refreshToken: Joi.string().required(),
    });
    return schema.validate(payload);
}

const DeleteAuthenticationPayloadSchema = (payload) => {
    const schema = Joi.object({
        refreshToken: Joi.string().required(),
    });
    return schema.validate(payload);
}

module.exports = { 
    PostAuthenticationPayloadSchema,
    PutAuthenticationPayloadSchema,
    DeleteAuthenticationPayloadSchema
};