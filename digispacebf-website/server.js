const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Servir les fichiers statiques (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'frontend')));
app.use(express.static(path.join(__dirname, 'pages')));

// --- ROUTES HTML ---
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'index.html'));
});

app.get('/apropos', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'apropos.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'services.html'));
});

app.get('/secteurs', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'secteurs.html'));
});

app.get('/spaceyaar', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'spaceyaar.html'));
});

app.get('/produits', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'produits.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'contact.html'));
});

// POST Formulaire contact
app.post('/contact', (req, res) => {
  const { nom, email, telephone, sujet, message } = req.body;

  console.log('Nouveau message reçu:');
  console.log({ nom, email, telephone, sujet, message });

  res.json({
    success: true,
    message: 'Votre message a bien été envoyé ! Nous vous contacterons très rapidement.'
  });
});

// --- POUR VERCEL : Exportation de l'app ---
module.exports = app;

// --- LOCALHOST ---
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Serveur Digital Space lancé sur http://localhost:${PORT}`);
  });
}
