const express = require("express");
const cors = require("cors");
const path = require('path');
const dotenv = require("dotenv");
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

app.use('/uploads', express.static('uploads'));


app.get("/", (req,res)=>{
  return res.status(200).send({message : "GoEducated.com - Backend", status:"true"})
});

const userAuthRoutes = require("./routes/user.auth.routes.js");
const courseRoutes = require("./routes/course.routes.js");
const communicationRoutes = require("./routes/communication.routes.js");
const enrollmentRoutes = require("./routes/enrollment.routes");
const studentEnrollmentRoutes = require("./routes/studentenrollment.routes");
const studentRoutes = require("./routes/student.routes");


app.use("/userauth", userAuthRoutes);
app.use("/course", courseRoutes);
app.use("/student", studentRoutes);
app.use("/communication", communicationRoutes);
app.use("/enrollment", enrollmentRoutes);
app.use("/student-enrollment", studentEnrollmentRoutes);


module.exports = app;






