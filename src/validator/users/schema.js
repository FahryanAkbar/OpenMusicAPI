const Joi = require('joi');

const UserPayloadSchema = (payload) => {
    const schema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().required(),
        fullname: Joi.string().required(),
    });

    return schema.validate(payload);
};

module.exports = { UserPayloadSchema };