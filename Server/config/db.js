import chalk from "chalk";
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const res = await mongoose.connect(process.env.MONGODB)
        if (res) {
            console.log(chalk.yellow("Database are connected Successfully!"))
        } else {
            console.error("Error in Database connection!")
        }
    } catch (error) {
        console.error(error)
    }
}

export default connectDB;