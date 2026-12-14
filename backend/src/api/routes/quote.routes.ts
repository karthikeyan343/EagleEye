import { Router } from 'express';
import { quoteController } from '../controllers/quote.controller';
import { validateQuote } from '../middleware/validate';

const router = Router();

router.post('/quote', validateQuote, (req, res) => {
   console.log("🔥 quoteRoutes: POST /quote reached");
  quoteController.submitQuote(req, res);
});

router.get('/quote', (req, res) => {
  quoteController.getQuotes(req, res);
});

export default router;
