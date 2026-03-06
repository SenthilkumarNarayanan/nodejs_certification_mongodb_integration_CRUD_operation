// models/moviemodel.js
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Movie name is required"],
        trim: true,
        unique: true  
    },
    genre: {
        type: String,
        required: [true, "Genre is required"],
        enum: {
            values: ['drama', 'sci-fi', 'adventure', 'action', 'comedy', 'horror'],
            message: '{VALUE} is not a valid genre'
        }
    },
    rating: {
        type: Number,  
        required: [true, "Rating is required"],
        min: [0, "Rating cannot be less than 0"],
        max: [10, "Rating cannot be more than 10"],
        set: v => parseFloat(v),  
        get: v => parseFloat(v)   
    },
    language: {
        type: String,
        required: [true, "Language is required"],
        trim: true
    },
    achievements: {
        type: String,
        default: ""    }
}, {
    timestamps: true,  
    toJSON: { getters: true },
    toObject: { getters: true }
});


export default mongoose.model("Movie", movieSchema);