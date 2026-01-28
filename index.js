import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';
import OpenAI from 'openai';
import path from 'path';

const app = express();
const upload = multer({ dest: 'uploads/' });
app.use(cors());

// Serviamo la cartella pubblica per i file HTML/CSS/JS
app.use(express.static('public'));

// Inserisci qui la tua chiave API OpenAI
const openai = new OpenAI({
  apiKey: 'LA_TUA_CHIAVE_API_QUI',
});

// Endpoint /analyze per ricevere immagini
app.post('/analyze', upload.single('image'), async (req, res) => {
  try {
    const imageData = fs.readFileSync(req.file.path);

    const result = await openai.images.analyze({
      model: 'gpt-image-1',
      image: imageData,
    });

    fs.unlinkSync(req.file.path);

    res.json({
      name: result.data[0].name,
      info: result.data[0].description,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Errore AI');
  }
});

// Serviamo index.html alla radice
app.get('/', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'public', 'index.html'));
});

// Avvio server su porta 3000
app.listen(3000, () => console.log('Server in ascolto sulla porta 3000'));
