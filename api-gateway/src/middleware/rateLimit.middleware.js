const rateLimiter = require('express-rate-limit');


module.exports = rateLimiter({
    windows: 15*60*1000, //convert in second
    max: 100, // 100 request/15mins
    Message: "Too many Request"
})