import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';

// Type aliases for Express types
type Request = express.Request;
type Response = express.Response;

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Constants (replace with your info)
const USER_INFO = {
  email: process.env.USER_EMAIL || 'tobiemma200@gmail.com',
  name: process.env.USER_NAME || 'Tobiloba Oladele',
  stack: process.env.USER_STACK || 'Node.js/Express',
};

// GET /me endpoint
app.get('/me', async (req: Request, res: Response) => {
  const timestamp = new Date().toISOString();

  try {
    // Fetch cat fact with timeout
    const catFactResponse = await axios.get('https://catfact.ninja/fact', {
      timeout: 5000, // 5 seconds
    });

    const fact = catFactResponse.data.fact;

    const response = {
      status: 'success' as const,
      user: USER_INFO,
      timestamp,
      fact,
    };

    res.setHeader('Content-Type', 'application/json');
    return res.status(200).json(response);
  } catch (error) {
    console.error('Cat Facts API error:', error);

    // Fallback fact if API fails
    const fallbackFact = 'Cats have five toes on their front paws and four on their back paws.';

    const response = {
      status: 'success' as const,
      user: USER_INFO,
      timestamp,
      fact: fallbackFact,
    };

    res.setHeader('Content-Type', 'application/json');
    return res.status(200).json(response);
  }
});

// Health check (optional but useful)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', uptime: process.uptime() });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
