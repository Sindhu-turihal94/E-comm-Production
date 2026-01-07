
let productservices = require('../services/product.services.js');
const getfinalproducts = async (req, res) => {
let finalproducts=await productservices.getallproducts();
res.status(200).json(finalproducts);
}
// const gettheproduct = async(req,res)=>{
//   let product=  await productservices.getoneproduct();
//     res.status(200).json({"msg":"got one product"})
// }
const storeallproducts = async (req, res) => {
 await productservices.createallproducts(req.body);
res.status(200).json({"msg":"product stored successfully"});
}
const updateapro = async(req,res)=>{
    await productservices.updatetheproducts(req.params.id,req.body);
    res.status(200).json({"msg":"product updated successfully"});
}
const deletepro = async (req, res) => {
await productservices.deletetheproducts(req.params.id);
res.status(201).json({"msg":"product deleted successfully"});
}
module.exports = { getfinalproducts,storeallproducts,deletepro ,updateapro};