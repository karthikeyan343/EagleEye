import Quote, { IQuote } from "../models/Quote";
import { CreateQuoteDto } from "../dtos/quote.dto";
import { sendEmail } from "./email.service";

export class QuoteService {
  async createQuote(data: CreateQuoteDto): Promise<IQuote> {
    console.log("QuoteService: creating quote");

    // -----------------------------------------
    // 1. Save quote to MongoDB
    // -----------------------------------------

    const quote = await Quote.create({
      name: data.name,
      email: data.email,
      phone: data.phone || "",
      requirement: data.requirement,
      message: data.message || "",
    });

    console.log(
      "QuoteService: quote saved to MongoDB:",
      quote._id
    );

    // -----------------------------------------
    // 2. Send quote details by email
    // -----------------------------------------

    try {
      await sendEmail({
        subject: `New Quote Request - ${data.name}`,

        text: `
New Quote Request - EagleEye Solution
=====================================

Customer Details

Name:
${data.name}

Email:
${data.email}

Phone:
${data.phone || "Not provided"}

Requirement:
${data.requirement}

Message:
${data.message || "Not provided"}

Submitted At:
${new Date().toLocaleString()}

=====================================
This email was automatically generated
from the EagleEye Solution website.
        `,
      });

      console.log(
        "QuoteService: email notification sent successfully"
      );
    } catch (error) {
      console.error(
        "QuoteService: email notification failed:",
        error
      );

      /*
       * The quote is already saved in MongoDB.
       * Therefore, an email failure will not
       * remove or lose the customer's quote.
       */
    }

    // -----------------------------------------
    // 3. Return saved quote to controller
    // -----------------------------------------

    return quote;
  }

  async getAllQuotes(): Promise<IQuote[]> {
    return Quote.find().sort({ createdAt: -1 });
  }
}

export const quoteService = new QuoteService();

export default quoteService;