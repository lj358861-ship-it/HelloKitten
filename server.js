const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- Data helpers ----------
function readJSON(file) {
  const raw = fs.readFileSync(path.join(__dirname, "data", file), "utf-8");
  return JSON.parse(raw);
}

function getCountries() {
  return readJSON("countries.json");
}

function getKittens() {
  return readJSON("kittens.json");
}

// In-memory store for contact messages (demo backend)
const contactMessages = [];

// ---------- View routes ----------
app.get("/", (req, res) => {
  const countries = getCountries();
  const kittens = getKittens();
  // A handful of photogenic kittens for the homepage carousel
  const carouselOrder = [
    "kitten-01.jpg", "kitten-09.jpg", "kitten-03.jpg", "kitten-14.jpg",
    "kitten-05.jpg", "kitten-08.jpg", "kitten-15.jpg", "cat-adult-02.jpg"
  ];
  res.render("index", { page: "accueil", countries, kittens, carouselOrder });
});

app.get("/adoption", (req, res) => {
  const countries = getCountries();
  const kittens = getKittens();
  const selected = (req.query.pays || "").toUpperCase();
  const activeCountry = countries.find((c) => c.code === selected) || null;
  res.render("adoption", {
    page: "adoption",
    countries,
    kittens,
    activeCountry,
  });
});

app.get("/contact", (req, res) => {
  const countries = getCountries();
  const selected = (req.query.pays || "").toUpperCase();
  const activeCountry = countries.find((c) => c.code === selected) || null;
  res.render("contact", {
    page: "contact",
    countries,
    activeCountry,
    sent: req.query.envoye === "1",
  });
});

app.post("/contact", (req, res) => {
  const { name, email, message, country } = req.body;
  const countries = getCountries();
  const activeCountry = countries.find((c) => c.code === country) || null;

  if (name && email && message && activeCountry) {
    contactMessages.push({
      name,
      email,
      message,
      country,
      date: new Date().toISOString(),
    });
  }

  res.redirect(`/contact?pays=${encodeURIComponent(country || "")}&envoye=1`);
});

app.get("/contrat-adoption", (req, res) => {
  const countries = getCountries();
  res.render("contrat", { page: "contrat", countries });
});

// ---------- JSON API ----------
app.get("/api/countries", (req, res) => {
  res.json(getCountries());
});

app.get("/api/kittens", (req, res) => {
  const kittens = getKittens();
  const pays = (req.query.pays || "").toUpperCase();
  if (pays) {
    return res.json(kittens.filter((k) => k.country === pays));
  }
  res.json(kittens);
});

app.post("/api/contact", (req, res) => {
  const { name, email, message, country } = req.body;
  const countries = getCountries();
  const activeCountry = countries.find((c) => c.code === country);

  if (!name || !email || !message || !activeCountry) {
    return res.status(400).json({ ok: false, error: "Champs manquants ou pays invalide." });
  }

  contactMessages.push({ name, email, message, country, date: new Date().toISOString() });
  res.json({ ok: true, phone: activeCountry.phone, phoneHref: activeCountry.phoneHref });
});

// ---------- 404 ----------
app.use((req, res) => {
  res.status(404).render("404", { page: "404" });
});

app.listen(PORT, () => {
  console.log(`🐾 HelloKitten en ligne sur le port ${PORT}`);
});
