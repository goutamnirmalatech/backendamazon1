const express = require('express');
const customerRoute = express.Router();
const  {getcustomer, postcustomer, deletecustomer, putcustomer, patchcustomer} = require('../../Controller/customer/customer');
const validateSchema = require('../../Controller/customer/customervalidation')




/**
 *  @swagger
 *  components:
 *        schemas:
 *              cart:
 *                  type: object
 *                  properties:
 *                        customerid:
 *                                      type: string
 *                        proid:
 *                                      type: string
 *                        qty:
 *                                      type: number
 *                        purchasedate:
 *                                      type: date
 *                     
 */

/**
 * @swagger
 * /viewcart:
 *        get:
 *             summary: node js 
 *             description: node js api
 *             responses:
 *                 200:
 *                    description: to test Get method
 *                    content:
 *                         application/json:
 *                                  schema:
 *                                      type: array
 *                                      items:
 *                                          $ref : '#components/schemas/cart'
 */

/**
 * @swagger
 * /addcart:
 *      post:
 *          summary: node js api
 *          description: nodejs api
 *          requestBody:
 *                  required: true
 *                  content:
 *                     application/json:
 *                         schema:
 *                              $ref : '#components/schemas/cart'
 *          responses:
 *               200:
 *                    description: added successfully
 */








/**
 * @swagger
 * /oddcart/{customerid}:
 *                patch:
 *                    summary: node js api
 *                    description: node js api
 *                    parameters:
 *                      - in: path
 *                        name:  customerid
 *                        required: true
 *                        description: string  customerid required
 *                        schema:
 *                              type: string
 *                    requestBody:
 *                        required: true
 *                        content:
 *                          application/json:
 *                            schema:
 *                               $ref : '#components/schemas/cart'
 *                    responses:
 *                       200:
 *                         description: updated successfully
 *                         content:
 *                            application/json:
 *                                  schema:
 *                                      type: array
 *                                      items:
 *                                          $ref : '#components/schemas/cart'
 */


/**
 * @swagger
 * /updatecart/{customerid}:
 *             delete:
 *                  summary: this api is used to check if delete method is working or not
 *                  description: this api is used to check if delete method is working or not
 *                  parameters:
 *                     - in: path
 *                       name:  customerid
 *                       required: true
 *                       description: string customerid required
 *                       schema:
 *                         type: string
 *                  responses:
 *                       200:
 *                            description: deleted succefully
 */


customerRoute.get('/viewcustomer', getcustomer);
customerRoute.post('/addcustomer',  postcustomer);
customerRoute.delete('/updatecustomer/:customerid',deletecustomer);
customerRoute.put('/deletecustomer/:customerid',putcustomer);
customerRoute.patch('/oddcustomer/:customerid',patchcustomer);


module.exports = customerRoute;