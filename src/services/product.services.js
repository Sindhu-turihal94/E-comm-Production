let finalproducts=require('../repository/product.repo');
let getallproducts=async()=>{
    return await finalproducts.fetchproducts();
}
// let getoneproduct=async()=>{
//     return await finalproducts.findproduct();
// }
let createallproducts=async({title,price,image})=>{
    return await finalproducts.createproducts({title,price,image});
}
let updatetheproducts=async(id,payload)=>{
    return await finalproducts.updateproducts(id,payload);
}
let deletetheproducts=async(id)=>{
    return await finalproducts.deleteproducts(id);
}
module.exports={getallproducts,createallproducts,deletetheproducts,updatetheproducts};