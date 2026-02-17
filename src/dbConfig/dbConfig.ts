import mongoose from "mongoose";

export async function connect() {
    try {
        mongoose.connect(process.env.MONGO_URI!)
        const connection = mongoose.connection;

        connection.on('connected', () => {
            console.log("MongoDB connected Successfully")
        })

        connection.on('error', (err) => {
            console.log("MongoDB connected Error", err)
            process.exit(1)
        })
    } catch (error) {
        console.log("MongoDB connection failed", error)

    }
}