//the purpose of this file is to connect to the database and export the pool object for use in other files

const Pool=require('pg').Pool; // this is the node-postgres module that allows us to connect to a PostgreSQL database

// create a new pool object with the database connection parameters
// it connect to the database using the provided parameters and returns a pool object that can be used to execute queries against the database
const pool=new Pool({
    user:"postgres",
    password:"040803",
    host:"localhost",
    port:5432,
    database:"perntodo"
});

module.exports=pool;