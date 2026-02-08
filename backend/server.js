require("dotenv").config();
const express = require("express");
const cors = require("cors");
require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/products", require("./routes/products"));
app.use("/api/payments", require("./routes/payments"));

app.listen(3000, ()=> console.log("Servidor activo"));
