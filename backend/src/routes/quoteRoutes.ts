import { Router } from "express";
import { quoteController } from "../api/controllers/quote.controller";
import { validateQuote } from "../api/middleware/validate";

const router = Router();

router.post(
  "/quote",
  validateQuote,
  (req, res) => {
    quoteController.submitQuote(req, res);
  }
);

router.get(
  "/quote", 
  (req, res) => {
    quoteController.getQuotes(req, res);
  }
);

export default router;