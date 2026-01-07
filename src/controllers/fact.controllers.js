let response = require('../services/fact.services');
let fetchfact = (req, res) => {
    res.json(response());
}
module.exports = fetchfact;