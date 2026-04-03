import mongoose from "mongoose";
import dotenv from "dotenv";

// Connect to MongoDB
dotenv.config();
mongoose.connect(process.env.url || "mongodb+srv://vinodhvishnu06:vishnu2003@cluster0.yed9tcm.mongodb.net/Keyvista?retryWrites=true&w=majority&appName=Cluster0");

// Schema
const propertySchema = new mongoose.Schema({}, { strict: false });
const Property = mongoose.model("property", propertySchema, "properties");

const check = async () => {
    try {
        const props = await Property.find({}, 'image title');
        console.log("Total properties:", props.length);
        props.slice(0, 5).forEach(p => console.log(p.image));
        
        let hasCloudinary = false;
        let hasNoSlashLocal = false;
        let hasSlashLocal = false;
        
        props.forEach(p => {
            if (p.image?.startsWith("http")) hasCloudinary = true;
            else if (p.image?.startsWith("/")) hasSlashLocal = true;
            else if (p.image?.startsWith("uploads")) hasNoSlashLocal = true;
        });
        
        console.log({ hasCloudinary, hasNoSlashLocal, hasSlashLocal });
    } catch (e) {
        console.error(e);
    } finally {
        process.exit(0);
    }
};

check();
