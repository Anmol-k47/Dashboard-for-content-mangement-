const HttpError = require("../models/http-error");
const mongoose = require("mongoose");
const axios = require("axios");
const tvs = require("../models/tv");

const { validationResult } = require("express-validator");
const dummyTvData = [
  {
    _id: "68556489911e6adde85ae79",
    title: "Asia Cup",
    content:
      "A high school chemistry teacher turned methamphetamine producer partners with a former student.",
    overview:
      "A dark drama about a man’s descent into the criminal underworld.",
    poster_path:
      "https://brand-websites-prod.s3.ap-south-1.amazonaws.com/sonysix-live/spnsportsindia/channel_logos/SONY_SportsTen1_SD.png",
    streamfrom:
      "https://dish.slivcdn.com/hls/live/2011747/TEN1HD/master_2000.m3u8",
  },
  {
    _id: "78556489911e6adde85ae80",
    title: "Champions League",
    content: "Top European football clubs battle for the prestigious trophy.",
    overview: "Thrilling football matches every week with top clubs competing.",
    poster_path:
      "https://upload.wikimedia.org/wikipedia/en/thumb/2/2e/UEFA_Champions_League_logo_2.svg/1200px-UEFA_Champions_League_logo_2.svg.png",
    streamfrom:
      "https://sports-streaming.example.com/champions-league/master.m3u8",
  },
  {
    _id: "88556489911e6adde85ae81",
    title: "The Space Odyssey",
    content:
      "An epic journey through space exploring alien worlds and civilizations.",
    overview:
      "Sci-fi adventure that pushes the boundaries of human imagination.",
    poster_path:
      "https://upload.wikimedia.org/wikipedia/en/4/4b/2001_A_Space_Odyssey.jpg",
    streamfrom: "https://space-stream.example.com/odyssey/master.m3u8",
  },
  {
    _id: "98556489911e6adde85ae82",
    title: "World Tennis Open",
    content:
      "The biggest tennis event featuring top-ranked players from around the world.",
    overview: "Exciting tennis matches with intense rallies and championships.",
    poster_path:
      "https://upload.wikimedia.org/wikipedia/en/thumb/8/8a/US_Open_logo_2017.png/1200px-US_Open_logo_2017.png",
    streamfrom: "https://tennis-stream.example.com/world-open/master.m3u8",
  },
  {
    _id: "a8556489911e6adde85ae83",
    title: "Live Concert: Rock Legends",
    content:
      "Experience legendary rock bands performing their greatest hits live.",
    overview:
      "A musical extravaganza with iconic rock performances and special effects.",
    poster_path:
      "https://upload.wikimedia.org/wikipedia/en/thumb/c/c0/Rockbandlogo.png/220px-Rockbandlogo.png",
    streamfrom: "https://music-stream.example.com/rock-legends/master.m3u8",
  },
];

const getTvData = async (req, res, next) => {
  let tvData;

  try {
    tvData = await tvs.find();
  } catch (err) {
    const error = new HttpError(
      "fetching TV data failed, please try again later",
      500
    );
    return next(error);
  }

  res.status(200).json({ Tv: tvData.map(tv => tv.toObject({ getters: true })),
  });
};


const addTvData = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log(errors);

    // return res.status(422).json({message:'invalid inputs passed please check your data',errors:errors.array()})
    throw new HttpError("invalid inputs passed please check your data", 422);
  }
  const { title, imageUrl, content, overview, streamfrom } = req.body;

  const existingTv = await tvs.findOne({
    streamfrom: streamfrom,
    poster_path: imageUrl,
  });

  if (existingTv) {
    const error = new HttpError("Tv data already exists", 422);
    return next(error);
  }
  const createdTv = new tvs({
    title,
    poster_path: imageUrl,
    content,
    overview,
    streamfrom,
  });

  try {
    const sess = await mongoose.startSession();
    sess.startTransaction();

    await createdTv.save({ session: sess });

    await sess.commitTransaction();
    sess.endSession();
  } catch (err) {
    console.error(err);
    const error = new HttpError(
      "Creating Tv data failed, please try again.",
      500
    );
    return next(error);
  }
  res.status(201).json({ Tv: createdTv });
};
const deleteTvData = async (req, res, next) => {
  let id = req.params.id;
  id = id.toString();

  let tvData;
  try {
   const tvData = await tvs.findOne({
  $or: [
    { _id: tvId },      // try by ID first
    { title: tvId }     // fallback to title
  ]
});
  } catch (error) {
    console.error(error);
    const error1 = new HttpError(
      "deleting trending data failed please try again later",
      500
    );

    return next(error1);
  }

  if (!tvData) {
    const error = new HttpError("could not find Tv data for this id", 404);
    return next(error);
  }

  try {
    const sess = await mongoose.startSession();
    sess.startTransaction();
    await tvData.deleteOne({ session: sess });
    await sess.commitTransaction();
    sess.endSession();
  } catch (err) {
    const error = new HttpError(
      "deleting Tv data failed, please try again.",
      500
    );
    return next(error);
  }

  res.status(200).json({ message: "deleted" });
};
const updateTvData = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log(errors);
    // return res.status(422).json({message:'invalid inputs passed please check your data',errors:errors.array()})
    throw new HttpError("invalid inputs passed please check your data", 422);
  }
  const { title, imageUrl, content, overview, streamfrom } = req.body;
  const tvId = req.params.id;
  let tvData;
  try {
    const tvData = await tvs.findOne({
  $or: [
    { _id: tvId },      // try by ID first
    { title: tvId }     // fallback to title
  ]
});
  } catch (err) {
    const error = new HttpError(
      "Something went wrong, could not update Tv.",
      500
    );
    return next(error);
  }
  if (!tvData) {
    const error = new HttpError("could not find Tv for this id", 404);
    return next(error);
  }

  tvData.title = title;
  tvData.poster_path = imageUrl;
  tvData.content = content;
  tvData.overview = overview;
  tvData.streamfrom = streamfrom;
  try {
    const sess = await mongoose.startSession();
    sess.startTransaction();
    await tvData.save({ session: sess });
    await sess.commitTransaction();
    sess.endSession();
  } catch (err) {
    const error = new HttpError(
      "Something went wrong, could not update Tv.",
      500
    );
    return next(error);
  }
  res.status(200).json({ tv: tvData.toObject({ getters: true }) });
};
exports.getTvData = getTvData;
exports.addTvData = addTvData;
exports.deleteTvData = deleteTvData;
exports.updateTvData = updateTvData;
