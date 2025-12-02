const Joi = require("joi");

const productcategorySchema = Joi.object({
    pid:Joi.string().required(),
    pname:Joi.string().required()
   
     
})

const validateSchema = (req, res,next) => {
    const {error} = productcategorySchema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    // return res.send("added successfully......");
    next()
}

module.exports = validateSchema;