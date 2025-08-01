const express = require('express');
const app = express();
const errorMiddleware = require('./middlewares/error')
const cookieParser = require('cookie-parser')
app.use(express.json());
app.use(cookieParser());


const ProductsRoute = require('./routes/product')
const authRoute = require('./routes/auth')
const orderRoute = require('./routes/order')



app.use('/api/v1/',ProductsRoute);
app.use('/api/v1/',authRoute);
app.use('/api/v1/', orderRoute)

app.use(errorMiddleware)
module.exports =app; 
