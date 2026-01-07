// create express router
let router = require('express').Router();
router.get('/', (req, res) => {
    res.json({
        message: ['server is active']
    })
})
module.exports = router;