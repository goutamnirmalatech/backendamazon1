const express = require('express');
const productRoute = express.Router();
const  {getproduct, postproduct, deleteproduct, putproduct, patchproduct} = require('../../Controller/product/product');
// const validateSchema = require('../../Controllers/workvalidation')


productRoute.get('/viewproduct', getproduct);
productRoute.post('/addproduct',  postproduct);
productRoute.delete('/updateproduct/:proid',deleteproduct);
productRoute.put('/deleteproduct/:proid',putproduct);
productRoute.patch('/oddproduct/:proid',patchproduct);


module.exports = productRoute;