const mongoose = require('mongoose');

const trending_schema = new mongoose.Schema({
    title: { type: String, required: true },
    overview: { type: String, required: false },
    poster_path: { type: String, required: false },
    release_date: { type: String, required: false },
    priority:{type:String,requried:false},
    media_type:{type:String,requried:false},
    streamfrom:{type:String,required:false},
    tag1:{type: String,required:false},// media type
    tag2:{type: String,required:false},//priority
    cmtype:{type:String,required:false},
    cmtypevalue:{type:String,required:false},
    genres:{type:String,required:false},
    cmsnum:{type:String,required:false},
    language:{ type:String,required:false},
    _id:{type:String,required:true},
    views:{type:String,required:false},
    likes:{type:String,required:false},
    rating:{type:String,required:false},
    time_to_display: {
    valid_till: { type: Date, default: Date.now, required: true }, 
    target_audience: { type: String, default: "all" },             // example new field
    show_between:{type:String,default:"Null",required:false}     
               // also can add other fields for future use
  }
},{timestamps:true});
trending_schema.index({ title: "text" });

// Compile the model
const trendings = mongoose.model('trendings', trending_schema);

trendings.syncIndexes()
  .then(() => console.log('Indexes synchronized'))
  .catch((err) => console.error('Error synchronizing indexes:', err));

module.exports = trendings;