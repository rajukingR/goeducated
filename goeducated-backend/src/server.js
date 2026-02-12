const app = require("./index");
const dotenv = require('dotenv')
const {connectDB} = require("./config/db.js");
dotenv.config();
const port = process.env.PORT


app.listen(port, async () => {

    await connectDB();

    console.log(
      `GoEducated.com backend listening at http://localhost:${port}`
    );
  });