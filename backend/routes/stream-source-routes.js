const stream_source=require('../controllers/stream_source_controller.js');
 
const express=require('express');

const router=express.Router();

router.post("/get_stream",stream_source.getStream);
router.post("/put_stream",stream_source.putStream);

// router.post("/",[
//     check('title').not().isEmpty(),
//     check('description').isLength({ min: 5 }),
//     check('image').not().isEmpty()],TrendingData.addTrendingData);

    module.exports=router;