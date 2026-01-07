let router = require('express').Router();
let fetchfact=require('../controllers/fact.controllers');
router.get('/fact',fetchfact)
module.exports = router;