const HttpError = require("../models/http-error");

// Firebase Admin SDK - DISABLED FOR NOW
// TODO: Configure Firebase when needed
// const admin = require("firebase-admin");

// Initialize Firebase Admin SDK with environment variables
// if (!admin.apps.length) {
//   const serviceAccount = {
//     type: "service_account",
//     project_id: process.env.FIREBASE_PROJECT_ID,
//     private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
//     private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
//     client_email: process.env.FIREBASE_CLIENT_EMAIL,
//     client_id: process.env.FIREBASE_CLIENT_ID,
//     auth_uri: process.env.FIREBASE_AUTH_URI || "https://accounts.google.com/o/oauth2/auth",
//     token_uri: process.env.FIREBASE_TOKEN_URI || "https://oauth2.googleapis.com/token",
//   };

//   admin.initializeApp({
//     credential: admin.credential.cert(serviceAccount),
//   });
// }

const sendNotification = async (req, res, next) => {
  const { title, body, image, token, topic, data } = req.body;

  if (!title || !body || (!token && !topic)) {
    return next(
      new HttpError("Missing required fields: title, body, and token or topic", 400)
    );
  }

  // TODO: Firebase notifications are disabled for now
  // When Firebase is configured, uncomment the code below
  
  try {
    // Simulate notification sending (for development)
    console.log("Notification would be sent:", {
      title,
      body,
      image,
      token,
      topic,
      data
    });

    res.status(200).json({
      message: "Notification service is currently disabled. Firebase not configured.",
      note: "Configure Firebase environment variables to enable notifications",
      simulatedData: {
        title,
        body,
        image,
        token,
        topic,
        data
      }
    });
  } catch (error) {
    console.error("Error in notification handler:", error);
    return next(new HttpError("Error processing notification request", 500));
  }

  // FIREBASE CODE (DISABLED) - Uncomment when Firebase is configured:
  /*
  // Build payload
  const message = {
    notification: { title, body, image },
    data: data || {},
  };

  try {
    let response;
    if (token) {
      message.token = token;
      response = await admin.messaging().send(message);
    } else if (topic) {
      message.topic = topic;
      response = await admin.messaging().send(message);
    }

    res.status(200).json({
      message: "Notification sent successfully",
      response,
    });
  } catch (error) {
    console.error("Error sending notification:", error);
    return next(new HttpError("Error sending notification", 500));
  }
  */
};

module.exports = sendNotification;
