// index.js (continued or new script)

// 1. Import and initialize the Firebase Admin SDK (same as before)
const admin = require("firebase-admin");

const serviceAccount = require("./sdk_firebase.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});


const topicName = "all"; 

// 3. Construct the message payload, targeting the topic
const message = {
  notification: {
    title: "Important Announcement!",
    body: "This message goes out to all users of our amazing app!",
  },
  topic: topicName, // <--- This is the key change!
};

// 4. Send the message to the topic
admin
  .messaging()
  .send(message)
  .then((response) => {
    // Response is a message ID string.
    console.log("Successfully sent message to topic:", response);
  })
  .catch((error) => {
    console.error("Error sending message to topic:", error);
  });
