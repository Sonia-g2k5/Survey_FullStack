const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Home Page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

// Form Submission
app.post("/submit", (req, res) => {
  const data = req.body;

  console.log("📊 Survey Data:", data);

 res.send(`
<html>
<head>
<title>Thank You</title>
<style>
body {
  font-family: Arial;
  background: #fff0f5;
  text-align: center;
  padding-top: 100px;
}

.box {
  background: white;
  display: inline-block;
  padding: 30px;
  border-radius: 10px;
}

h1 {
  color: #ff69b4;
}

a {
  text-decoration: none;
  color: white;
  background: #ff69b4;
  padding: 10px 20px;
  border-radius: 20px;
}
</style>
</head>

<body>

<div class="box">
  <h1>Thank You for Your Feedback!</h1>
  <p>Your response helps us improve our products.</p>
  <br>
  <a href="/">Back to Home</a>
</div>

</body>
</html>
`);
// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});