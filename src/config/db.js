const mongoose = require('mongoose')

function connectDB(){
    mongoose.connect(process.env.MONGODB_UPI)
    .then(()=>{
        console.log('Successfully connected to DB')
    })
    .catch(err=>{
        console.log('Error connecting to DB')
        process.exit(1)
    })
}

module.exports = connectDB