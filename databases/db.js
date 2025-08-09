const mongoose = require("mongoose")

const connectToDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Mongodb connected succesfully")
    } catch (error) {
        console.error("Mongodb connection failed", error.message)
        process.exit(1)
    }
}

module.exports = connectToDB