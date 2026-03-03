const express = require('express');
const { nanoid } = require('nanoid');
const QRCode = require('qrcode');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

const urlDatabase = {};

app.post('/shorten', async (req, res) => {
    const { longUrl } = req.body;
    if (!longUrl) return res.status(400).json({ error: 'Falta URL' });

    const id = nanoid(6); 
    urlDatabase[id] = longUrl;

    const shortUrl = `http://localhost:${PORT}/${id}`;
    
    try {
        const qrCodeImage = await QRCode.toDataURL(shortUrl, {
            margin: 2,
            scale: 10,
            color: {
                dark: '#4f46e5', // El color índigo del diseño
                light: '#ffffff'
            }
        });
        
        res.json({ short: shortUrl, qr: qrCodeImage });
    } catch (err) {
        res.status(500).json({ error: 'Error QR' });
    }
});

app.get('/:id', (req, res) => {
    const longUrl = urlDatabase[req.params.id];
    if (longUrl) return res.redirect(longUrl);
    res.status(404).send('No encontrado');
});

app.listen(PORT, () => {
    console.log(`🚀 ShortyQR funcionando en http://localhost:${PORT}`);
});