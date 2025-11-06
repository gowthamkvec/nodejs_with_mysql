const { createPool } = require('mysql');

const pool = createPool ({
    host:"localhost",
    user:"root",
    password:"",
    database:"employees",
    connectionLimit:10
})

pool.query("SELECT * FROM details WHERE",(err, result, fields) => {
    if(err){
        return console.log(err);
    }
    return console.log(result);
})
