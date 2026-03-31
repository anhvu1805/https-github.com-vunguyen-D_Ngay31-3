const mongoose = require("mongoose")
const app = require("./app")

mongoose.connect("mongodb://127.0.0.1:27017/chat")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err))

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000")
})