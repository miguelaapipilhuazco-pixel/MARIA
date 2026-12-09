import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json({ limit: '50mb' }));

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  // API Routes
  app.post('/api/chat', async (req, res) => {
    try {
      const { prompt, model = 'models/gemini-2.5-flash', useThinking = true, mediaBase64, mediaMimeType } = req.body;
      
      const config: any = {};
      if (useThinking) {
        config.thinkingConfig = {
          thinkingLevel: ThinkingLevel.HIGH
        };
      }

      const contents: any[] = [];
      if (mediaBase64 && mediaMimeType) {
        const cleanBase64 = mediaBase64.replace(/^data:[a-z0-9\/]+\s*;base64,/, '');
        contents.push({
          inlineData: {
            mimeType: mediaMimeType,
            data: cleanBase64
          }
        });
      }
      contents.push(prompt || 'Analiza el contenido adjunto.');

      const response = await ai.models.generateContent({
        model: model,
        contents,
        config
      });

      res.json({
        success: true,
        text: response.text || 'Sin respuesta del modelo.',
        thinkingTime: useThinking ? 'High Thinking Level applied' : 'Standard'
      });
    } catch (error: any) {
      console.error('Error in /api/chat:', error);
      res.status(500).json({ success: false, error: error.message || 'Error al procesar la solicitud con IA.' });
    }
  });

  // Metal Identification endpoint (using Qwen / Gemini multimodal analysis)
  app.post('/api/identify-metal', async (req, res) => {
    try {
      const { imageBase64, sampleData } = req.body;
      
      const parts: any[] = [
        {
          text: "Actúa como Qwen Metal Intelligence y Gemini Advanced Material Scientist. Analiza la imagen de la muestra metálica o los datos proporcionados y determina: 1. Tipo de metal o aleación exacta. 2. Propiedades físico-químicas (densidad, punto de fusión, resistencia a la tracción). 3. Aplicación científico-tecnológica avanzada. 4. Nivel de pureza estimado. Devuelve un análisis técnico estructurado."
        }
      ];

      if (imageBase64) {
        const base64Data = imageBase64.replace(/^data:image\/[a-z]+;base64,/, '');
        parts.push({
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Data
          }
        });
      }

      if (sampleData) {
        parts.push({ text: `Datos adicionales del sensor: ${JSON.stringify(sampleData)}` });
      }

      const response = await ai.models.generateContent({
        model: 'models/gemini-2.5-flash',
        contents: parts,
        config: {
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH
          }
        }
      });

      res.json({
        success: true,
        analysis: response.text || 'Análisis de metal completado con éxito.'
      });
    } catch (error: any) {
      console.error('Error in /api/identify-metal:', error);
      res.status(500).json({ success: false, error: error.message || 'Error al identificar el metal.' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`AetherLab AI Server running on port ${PORT}`);
  });
}

startServer();
