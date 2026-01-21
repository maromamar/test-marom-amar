
import mongoose from "mongoose";
const CompanySchema = new  mongoose.schema({
    name: String,
    size: Number,
    industry: String,
    budget: Number,
});

export default mongoose.model("company", CompanySchema);