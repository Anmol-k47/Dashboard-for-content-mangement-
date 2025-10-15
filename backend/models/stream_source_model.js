const mongoose = require('mongoose');
let Schema = mongoose.Schema;

let StreamSourceALL = new Schema({
    _id: { type: String, required: true }, 
    media_type: { type: String, required: true }, 
    season: { type: String, required: false }, 
    episode: { type: String, required: false }, 
    title:{type:String,required:false},
    streamfrom: [
        {
            quality: { type: String, required: true }, 
            urls: [
                {
                    url: { type: String, required: true },
                    priority: { type: Number, required: true },
                    status: { type: String, default: "200" }, 
                    lastCheckedAt: { type: Date } 
                }
            ]
        }
    ],
    isHdCam: { type: Boolean, default: false },

}, { timestamps: true });

module.exports = mongoose.model("stream_dbs", StreamSourceALL);
