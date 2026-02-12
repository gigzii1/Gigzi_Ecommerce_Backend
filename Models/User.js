const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    // Auth is email-only
    email: { type: String, required: true, unique: true, sparse: true, trim: true, lowercase: true },

    // Mobile is optional (no longer used for authentication)
    mobile: { type: String, required: false, trim: true },

    // OAuth provider information
    oauthProvider: { type: String, enum: ["google", "facebook", "apple"], default: null },
    oauthId: { type: String, default: null }, // Provider's user ID
    profilePicture: { type: String, default: null }, // From OAuth provider

    role: { type: String, enum: ["user", "artist", "admin"], default: "user" },

    portfolio: { type: String },
    address: { type: String },
    pricing: { type: Number },
    permissions: { type: Array },

    // Admin can block artists for unusual activity
    isBlocked: { type: Boolean, default: false },
    blockedReason: { type: String, default: null }, // Reason for blocking
    blockedAt: { type: Date, default: null },

    city: { type: String },
    bio: { type: String },
    voiceNote: { type: String }, // Optional: URL to audio recording for bio

    genres: { type: [String], default: [] }, 

    eventcategories: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Eventcategory" },
    ],

    addresses: [
      {
        street: String,
        city: String,
        state: String,
        pincode: String,
      },
    ],

    pushToken: {
      type: String,
      default: null,
    },

    embeddingUpdatedAt: { type: Date, default: null },
    vectorIndexed: { type: Boolean, default: false },
    
    preferred_language: { 
      type: String, 
      enum: ["en", "hi", "mr"], 
      default: "en" 
    },

    artistProfile: {
      completed: { type: Boolean, default: false },
      name: { type: String },
      category: { type: String },
      city: { type: String },
      languages: [{ type: String, enum: ["en", "hi", "mr"] }],
      profilePhoto: { type: String },
      address: { type: String },
      eventcategories: [{ type: mongoose.Schema.Types.ObjectId, ref: "Eventcategory" }],
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
