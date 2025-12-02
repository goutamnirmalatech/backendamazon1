const Joi = require("joi");

const customerSchema = Joi.object({
    pid:Joi.string().required(),
    pname:Joi.string().required()
   
     
})

const validateSchema = (req, res,next) => {
    const {error} = customerSchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("added successfully......");
    next()
}

module.exports = validateSchema;