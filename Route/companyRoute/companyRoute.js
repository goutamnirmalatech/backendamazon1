const express = require('express');
const companyRoute = express.Router();
const  {getcompany, postcompany, deletecompany, putcompany, patchcompany} = require('../../Controller/company/company');
const validateSchema = require('../../Controller/company/companyvalidation')


/**
 *  @swagger
 *  components:
 *        schemas:
 *              company:
 *                  type: object
 *                  properties:
 *                        pid:
 *                              type: string
 *                        pname:
 *                              type: string
 *                     
 */

/**
 * @swagger
 * /viewcompany:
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
 *                                          $ref : '#components/schemas/company'
 */

/**
 * @swagger
 * /addcompany:
 *      post:
 *          summary: node js api
 *          description: nodejs api
 *          requestBody:
 *                  required: true
 *                  content:
 *                     application/json:
 *                         schema:
 *                              $ref : '#components/schemas/company'
 *          responses:
 *               200:
 *                    description: added successfully
 */








/**
 * @swagger
 * /oddcompany/{pid}:
 *                patch:
 *                    summary: node js api
 *                    description: node js api
 *                    parameters:
 *                      - in: path
 *                        name: pid
 *                        required: true
 *                        description: string pid required
 *                        schema:
 *                              type: string
 *                    requestBody:
 *                        required: true
 *                        content:
 *                          application/json:
 *                            schema:
 *                               $ref : '#components/schemas/company'
 *                    responses:
 *                       200:
 *                         description: updated successfully
 *                         content:
 *                            application/json:
 *                                  schema:
 *                                      type: array
 *                                      items:
 *                                          $ref : '#components/schemas/company'
 */


/**
 * @swagger
 * /updatecompany/{pid}:
 *             delete:
 *                  summary: this api is used to check if delete method is working or not
 *                  description: this api is used to check if delete method is working or not
 *                  parameters:
 *                     - in: path
 *                       name: pid
 *                       required: true
 *                       description: string pid required
 *                       schema:
 *                         type: string
 *                  responses:
 *                       200:
 *                            description: deleted succefully
 */

companyRoute.get('/viewcompany', getcompany);
companyRoute.post('/addcompany',  postcompany);
companyRoute.delete('/updatecompany/:pid',deletecompany);
// companyRoute.put('/deletecompany/:id',putcompany);
companyRoute.patch('/oddcompany/:pid',patchcompany);


module.exports = companyRoute;