import mongoose from "mongoose";
export const connectDB =async()=>{
    await mongoose.connect('mongodb+srv://Nimorl:333444@cluster0.6ruyoph.mongodb.net/FoodWebite')
    .then(() => console.log("DB connected"))
    .catch((err) => console.error("DB connection error:", err));

}