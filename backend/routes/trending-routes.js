const express = require("express");
const { check } = require("express-validator");
const TrendingData = require("../controllers/trending-controlls");

const router = express.Router();

// router.delete("/:tid",TrendingData.deleteTrendingData);
router.post("/put_trending", TrendingData.updateTrendingData);
router.get("/get_trending", TrendingData.getTrendingData);
router.post("/delete_trending", TrendingData.deleteTrendingData);
// router.delete("/:tid",TrendingData.deleteTrendingData);
// router.post("/put_trending",TrendingData.updateTrendingData);
router.post(
  "/add",
  [
    check("title").not().isEmpty(),
    check("overview").isLength({ min: 5 }),
    check("poster_path").not().isEmpty(),
    check("media_type").not().isEmpty(),
    check("release_date").not().isEmpty(),

    check("_id").not().isEmpty(),
  ],
  TrendingData.addTrendingData
);
router.patch(
  "/put_trending/:id",
  [
    check("title").not().isEmpty(),
    check("overview").isLength({ min: 5 }),
    check("poster_path")
  .notEmpty()
  .custom((value) => {
    return (
      value.startsWith("http") ||
      value.startsWith("https") ||
      value.startsWith("data:image/")
    );
  })
  .withMessage("Poster must be a valid URL or base64 string")
,
    check("media_type").not().isEmpty(),
    check("release_date").not().isEmpty(),
  ],
  TrendingData.updateTrendingData
);

module.exports = router;
