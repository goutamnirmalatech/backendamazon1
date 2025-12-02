const Joi = require("joi");

const cartSchema = Joi.object({
    customerid:Joi.string().required(),
    proid:Joi.string().required(),
    qty:Joi.number().required(),
    purchasedate:Joi.date().required()
     
})
3
const validateSchema = (req, res,next) => {
    const {error} = cartSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("added successfully......");
    next()
}

module.exports = validateSchema;