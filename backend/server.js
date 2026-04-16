console.log("🔥 Correct server.js is running");
const express = require("express");
const admin = require("./firebaseAdmin"); 
const verifyFirebaseToken = require("./middleware/verifyFirebaseToken");

const app = express();

app.use(express.json());


app.get("/protected", verifyFirebaseToken, (req, res) => {
  res.json({
    message: "You are authenticated!",
    user: req.user,
  });
});

app.get("/", (req, res) => {
  res.send("API is running...");
});

// 🔥 TEST ROUTE
app.get("/check-firebase", async (req, res) => {
  console.log("🔥 test-firebase route hit");

  try {
    const users = await admin.auth().listUsers(1);
    res.json({
      message: "Firebase connected successfully",
      users,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error connecting Firebase",
      error: error.message,
    });
  }
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});