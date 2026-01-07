let router=require('express').Router();
let productcontroller=require('../controllers/product.controllers');
router.get('/products',productcontroller.getfinalproducts);
router.post('/products',productcontroller.storeallproducts);
router.delete('/products/:id',productcontroller.deletepro);
router.put('/products/:id',productcontroller.updateapro);
module.exports=router;