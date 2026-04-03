import mongoose from "mongoose";

let userschema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  mobile: {
    type: String,
    required: true
  },
  DOB: {
    type: Date,
  },
  adrass: {
    type: String
  },
  prooftype: {
    type: String,
  },
  password: {
    type: String,
    required: true
  },
  usertype: {
    type: String,
    default: "user" // This is your role: "user" or "agent"
  },
  proofnum: {
    type: String,
  },
  profileImage: {
    type: String,
  },
  experiance: {
    type: String,
  },
  language: {
    type: String,
  },
  profession: {
    type: String,
  },
  status: {
    type: String,
    default: "active"
  },

  // --- ADD THESE SUBSCRIPTION FIELDS ---
  subscription: {
  planId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "SubscriptionPlan"
  },
  planType: { 
    type: String, 
    enum: ["Gold", "Diamond", "none"], 
    default: "none" 
  },
  startDate: { 
    type: Date 
  },
  expiryDate: { 
    type: Date 
  },
  isActive: { 
    type: Boolean, 
    default: false 
  }
}
  // ---------------------------------------
})

let user = mongoose.model("user", userschema)
export default user;
