 let respose=require('../services/status.services');
 let serverStatus = (req, res) => {
    res.json(respose());
}
module.exports =  serverStatus ;