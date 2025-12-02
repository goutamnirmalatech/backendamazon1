// const express = require('express');
// const company = express();
// company.use(express.json());
// const cors = require('cors');
// company.use(cors())
// const dotenv = require('dotenv');
// dotenv.config();
// const swaggerui  = require('swagger-ui-express');
// const swaggerjsdoc = require('swagger-jsdoc');
// const companyRouter = require('./Route/companyRoute/companyRoute');
// company.use('/', companyRouter);
// const port=5500;

// const option = {
//     definition: {
//         openapi: "3.0.0",
//         info: {
//             title: "node js api documentation for API",
//             version: "1.0.0"
//         },
//         servers: [
//             {
//                 url:'http://localhost:5500'
//             }
//         ]
//     },
//     apis: ['./Route/companyRoute/companyRoute.js']
//    }
//    company.use('/testing',swaggerui.serve,swaggerui.setup(swaggerjsdoc(option)))
//    company.listen(port,()=>{
//     console.log(`server is running on ${port} port`)  
// })


const express = require('express');
const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors())
const dotenv = require('dotenv');
dotenv.config();
const swaggerui  = require('swagger-ui-express');
const swaggerjsdoc = require('swagger-jsdoc');
const cartRouter = require('./Route/cartRoute/cartRoute');
app.use('/', cartRouter);
const companyRouter = require('./Route/companyRoute/companyRoute');
app.use('/', companyRouter);
const productcategoryRoute = require('./Route/productcategoryRoute/productcategoryRoute');
app.use('/', productcategoryRoute);
const productRoute = require('./Route/productRoute/productRoute');
app.use('/', productRoute);
const customerRoute = require('./Route/customerRoute/customerRoute');
app.use('/', customerRoute)
const port=5500;

const option = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "node js api documentation for API",
            version: "1.0.0"
        },
        servers: [
            {
                url:'http://localhost:5500'
            }
        ]
    },
    apis: ['./Route/cartRoute/cartRoute.js']
   }
   app.use('/testing',swaggerui.serve,swaggerui.setup(swaggerjsdoc(option)))
   app.listen(port,()=>{
    console.log(`server is running on ${port} port`)  
})


// const express = require('express');
// const company = express();
// const cors = require('cors')
// const port = 5500;
// company.use(cors())
// const swaggerui  = require('swagger-ui-express');
// const swaggerjsdoc = require('swagger-jsdoc');
// company.use(express.json())
// const dotenv = require('dotenv');
// dotenv.config();
// const companyRoute = require('./Route/companyRoute/companyRoute');
// company.use('/', companyRoute)

// company.listen(port, () => {
//     console.log(`server is running on port ${port}`)
// })

// const express = require('express');
// const productcategory = express();
// const port = 5500;
// productcategory.use(express.json())

// const productcategoryRoute = require('./Route/productcategoryRoute/productcategoryRoute');
// productcategory.use('/', productcategoryRoute)

// productcategory.listen(port, () => {
//     console.log(`server is running on port ${port}`)
// })

// const express = require('express');
// const app = express();
// let cors = require('cors')

// const port = 5500;
// app.use(cors())
// app.use(express.json())
// const dotenv = require('dotenv');
// dotenv.config();
// const productRoute = require('./Route/productRoute/productRoute');
// app.use('/', productRoute)

// app.listen(port, () => {
//     console.log(`server is running on port ${port}`)
// })

// const express = require('express');
// const customer = express();
// const port = 5500;
// customer.use(express.json())
// const dotenv = require('dotenv');
// dotenv.config();
// const customerRoute = require('./Route/customerRoute/customerRoute');
// customer.use('/', customerRoute)

// customer.listen(port, () => {
//     console.log(`server is running on port ${port}`)
// })

// const express = require('express');
// const cart = express();
// const port = 5500;
// cart.use(express.json())
// const dotenv = require('dotenv');
// dotenv.config();
// const cartRoute = require('./Route/cartRoute/cartRoute');
// cart.use('/', cartRoute)

// cart.listen(port, () => {
//     console.log(`server is running on port ${port}`)
// })