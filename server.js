const express = require("express");
const axios = require("axios");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());

const API_KEY = process.env.API_KEY;

/* WEATHER */
app.get("/weather", async (req, res) => {

try {

const city = req.query.city;

const response =
await axios.get(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
);

res.json(response.data);

}

catch {

res.json({
error:"City not found"
});

}

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
