const express=require('express');
const {check}=require('express-validator');
const Tv=require('../controllers/Tv-controlls');

const router=express.Router();

router.get("",Tv.getTvData);
router.post("/add",  [
    check("title").notEmpty().withMessage("Title is required"),
    check("content").notEmpty().withMessage("Content is required"),
    check("overview").notEmpty().withMessage("Overview is required"),
    check("imageUrl").isURL().withMessage("Poster URL must be valid"),
    check("streamfrom").isURL().withMessage("Stream link must be valid"),
  ],Tv.addTvData);
router.delete("/:id", Tv.deleteTvData);
router.patch("/:id", [
    check("title").notEmpty().withMessage("Title is required"),
    check("content").notEmpty().withMessage("Content is required"), 
    check("overview").notEmpty().withMessage("Overview is required"),
    check("poster_path")
  .notEmpty()
  .custom((value) => {
    return (
      value.startsWith("http") ||
      value.startsWith("https") ||
      value.startsWith("data:image/")
    );
  })
  .withMessage("Poster must be a valid URL or base64 string"),
    check("streamfrom").isURL().withMessage("Stream link must be valid"),
    ], Tv.updateTvData);

module.exports=router;