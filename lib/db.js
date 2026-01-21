import mongoose from "mongoose";
export async function connectDB() {
    if (mongoose.connection.readstate === 1) return;
    const uri = process.env.MONGODB_URI;
    if (!uri)
    {throw new Eror("Missing MOMNGODB_URI in .ebv.local");}
    await mongoose.connect(uri);
}