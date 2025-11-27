const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const userRoutes = require("./routes/userRoutes");
const personalRoutes = require("./routes/personalRoutes");
const jobRoutes = require("./routes/jobRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const { swaggerUi, swaggerSpec } = require("./swagger");

const app = express();
app.use(bodyParser.json());

// Routes
app.use("/user", userRoutes);
app.use("/personal", personalRoutes);
app.use("/job", jobRoutes);
app.use("/attendance", attendanceRoutes);

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// MongoDB connection
mongoose.connect("mongodb+srv://divinkumar02012002_db_user:divin123@flyers-soft.jndrtke.mongodb.net/test", 
)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.listen(3000, () => console.log("Server running on port 3000"));


