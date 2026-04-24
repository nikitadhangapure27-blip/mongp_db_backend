const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://nikitadhangapure27_db_user:Nikita%402005@db.x1fgjwl.mongodb.net/mongodb_app')
        console.log('Database connected successfully!!!')
    } catch (error) {
        console.error('Database connection failed!!!')
        console.log(error)
        process.exit(1)
    }
}

module.exports = connectDB