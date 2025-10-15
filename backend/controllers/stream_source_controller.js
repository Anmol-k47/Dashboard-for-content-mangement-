const streamSchema = require("../models/stream_source_model.js");
const streamStatus = require("../Utils/Stream_Status.js");
const List = require("../models/list_model");
const axios = require("axios");
//match the credentials here also to feed into db which worker put successfull how many items
async function getStream(req, res, next) {
  let { _id, media_type, season, episode, quality } = req.body;
  let doc;
  let id = _id;
  if (season && episode) {
    id = `${_id}s=${season}e=${episode}`;
  }
  // console.log(id);
  try {
    doc = await streamSchema.findById(id);
    // console.log(doc);
  } catch (error) {
    return res.status(500).json("internal server error");
  }
  if (!doc) {
    return res.status(404).json("no media found");
  }
  try {
    let url = await streamStatus(doc.streamfrom, quality, doc);
    if (url) {
      //additional check if not null
      res.status(200).json({ url });
    } else {
      res.status(404).json("no working url found");
    }
  } catch (error) {
    return res.status(500).json("internal server error");
  }
}

async function putStream(req, res, next) {
  const { _id, media_type, streamfrom, season, episode, title, isHdCam } = req.body;
  
  if (isHdCam === undefined) {
    req.body.isHdCam = false;
  }
  
  if (!_id || !media_type || !streamfrom) {
    return res.status(400).json({ error: "Bad request: Missing required fields" });
  }
  
  try {
    // Generate document ID
    let docId = _id;
    if (season && episode) {
      docId = `${_id}s=${season}e=${episode}`;
    }
    
    // Save to stream database
    const streamDoc = {
      _id: docId,
      media_type,
      streamfrom,
      season: media_type === "tv" ? season : null,
      episode: media_type === "tv" ? episode : null,
      title,
      isHdCam: isHdCam || false
    };
    
    const updatedStream = await streamSchema.findOneAndUpdate(
      { _id: docId },
      streamDoc,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    
    console.log("✅ Stream source updated successfully");
    
    // If it's HD Cam, also save to List collection
    if (isHdCam) {
      const listDoc = {
        _id: _id,
        media_type: media_type,
        title: title || "HD Cam Content",
        season: media_type === "tv" ? season : null,
        episode: media_type === "tv" ? episode : null,
        assigned_to: "system",
        created_by: "system",
        notes: "HD Cam content uploaded",
        priority_status: "hd_cam_update",
      };

      try {
        await List.findByIdAndUpdate(_id, listDoc, {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true,
        });
        console.log("✅ HD Cam content added to list");
      } catch (err) {
        console.error("Error saving HD Cam to List:", err);
        // Don't fail the main request if list update fails
      }
    }
    
    return res.status(200).json({ 
      message: "Stream updated successfully",
      streamId: docId,
      isHdCam: isHdCam
    });
    
  } catch (err) {
    console.error("Error updating stream:", err);
    return res.status(500).json({ 
      error: "Internal server error", 
      details: err.message 
    });
  }
  // let id = _id;
  // if (season && episode) {
  //   id = `${_id}s=${season}e=${episode}`;
  // }

  // try {
  //   const updatedDoc = await streamSchema.findOneAndUpdate(
  //     { _id: id },
  //     { media_type, streamfrom, season, episode, title, isHdCam },
  //     { upsert: true, new: true, setDefaultsOnInsert: true }
  //   );

  //   return res.status(200).json({ updatedDoc });
  // } catch (error) {
  //   return res
  //     .status(500)
  //     .json({ error: "Internal server error", details: error.message });
  // }
}

exports.putStream = putStream;
exports.getStream = getStream;
