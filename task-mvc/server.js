const express = require("express");
const app = express();

const taskRoutes = require("./Routes/taskRoutes");

app.use(express.json());

// use routes
app.use("/", taskRoutes);

app.listen(3000, () => {
  console.log("MVC Task API running on port 3000");
});