const express = require('express');
const productcategoryRoute = express.Router();
const  {getproductcategory, postproductcategory, deleteproductcategory, putproductcategory, patchproductcategory} = require('../../Controller/productcategory/productcategory');
// const validateSchema = require('../../Controllers/workvalidation')


productcategoryRoute.get('/viewproductcategory', getproductcategory);
productcategoryRoute.post('/addproductcategory',  postproductcategory);
productcategoryRoute.delete('/updateproductcategory/:cid',deleteproductcategory);
// companyRoute.put('/deletecompany/:id',putcompany);
productcategoryRoute.patch('/oddproductcategory/:cid',patchproductcategory);


module.exports = productcategoryRoute;