const express = require('express')
const app = express()


function validateProduct(req, res, next){
      const { name, price, category, stock } = req.body;

      if (name == null || price == null || category == null || stock == null ){
        return res.status(400).json({message: "All fields are important"})
      }

      if (typeof name !== 'string'){
        return res.status(400).json({message: "Name must be a string"})
      }
      if (typeof price !== 'number'){
        return res.status(400).json({message: "Price must be a Number"})
      }
      if (typeof category !== 'string'){
        return res.status(400).json({message: "Category must be a string"})
      }
      if (typeof stock !== 'number'){
        return res.status(400).json({message: "Stock must be a number"})
      }

      next()
}

module.exports = validateProduct