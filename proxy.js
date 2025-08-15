const express = require("express");
const axios = require("axios");
const app = express();

// Middleware CORS pour autoriser toutes les origines
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  // Tu peux aussi ajouter ces en-têtes si besoin pour méthodes/headers spécifiques
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  next();
});

app.get("/reverse", async (req, res) => {
  const { lat, lon } = req.query;
  try {
    const response = await axios.get(
      "https://nominatim.openstreetmap.org/reverse",
      {
        params: { format: "json", lat, lon },
        headers: {
          "User-Agent":
            "meteo-mobile/1.0 (contact: contact.public.hd@gmail.com)",
        },
      }
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
