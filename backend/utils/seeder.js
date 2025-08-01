const connectDatabase = require('../config/database');
const Products = require('../data/products.json');
const Product = require('../models/productModel')
const dotenv =require('dotenv');

dotenv.config({path:'backend/config/config.env'})

connectDatabase()

const seedProducts = async()=>{
    try {
        await Product.deleteMany()
        console.log('Products deleted');      
       await Product.insertMany(Products)
        console.log('All products added');      
        } catch (error) {
        console.log(error.message);
        
    }
    process.exit()
}

seedProducts()