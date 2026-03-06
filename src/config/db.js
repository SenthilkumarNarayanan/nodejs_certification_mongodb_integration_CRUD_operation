import mongoose from "mongoose";

const MONGO_URI=process.env.MONGO_URI || "mongodb://127.0.0.1:27017/edurekaMovies"

 const connectDB = async ()=>{

    try {
        await mongoose.connect(MONGO_URI)
        console.log("mongodb connected")
    } catch (error) {
        console.error(error)
    }
}
export default connectDB