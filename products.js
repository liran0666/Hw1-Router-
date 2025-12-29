//meital israel liran edelshten
const express = require('express');
const router = express.Router();
const path = require('path');
const prods = require('../data');
const products = prods.products;

const validation = (req, res, next) => {
  const addedProd = req.body;

  if (
    !addedProd ||
    !addedProd.price ||
    !addedProd.name ||
    !addedProd.id ||
    !addedProd.stock ||
    addedProd.price <= 0 ||
    addedProd.stock <= 0
  )
    res.send('error, one of the parameters is not valid');
  next();
};

router.get('/', (req, res) => {
  res.json(products);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  const prod = products.find(p => p.id === id);

  if (prod) res.json(prod);
  else res.status(404).send('was not found');
});

router.post('/', validation, (req, res) => {
  const addedProd = req.body;
  let found = null;
  if (addedProd) found = products.find(u => u.id == addedProd.id);
  if (found) res.status(400).send('product with the same id already exists');
  products.push(addedProd);
  res.send('added succsefully');

  console.log(products);
});
router.put('/:id', validation, (req, res) => {
  const prodToUpdate = req.body;
  const idOfP = req.params.id;
  if (idOfP) {
    const indexof = products.findIndex(p => p.id == idOfP);
    if (indexof != -1) {
      products[indexof] = prodToUpdate;
      console.log(products);
      res.send('updated succesfully');
    } else {
      res.status(404).send('product id not found');
    }
  }
});
router.delete('/:id', (req, res) => {
  const idOfP = req.params.id;
  if (idOfP) {
    const indexof = products.findIndex(p => p.id == idOfP);
    if (indexof != -1) {
      products.splice(indexof, 1);
      console.log(products);
      res.send('removed succesfully');
    } else res.status(404).send('product id not found');
  }
});

module.exports = router;
