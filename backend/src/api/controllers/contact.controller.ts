import { Request, Response } from 'express';
import Contact from '../../models/Contact';
import { contactService } from '../../services/contact.service';
import { sendSuccess, sendError } from '../../utils/response';
import { logger } from '../../utils/logger';

export class ContactController {
  async submitContact(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const { name, email, phone, message } = req.body;

      console.log('ContactController: request received');

      // Save contact to MongoDB
      const contact = await Contact.create({
        name,
        email,
        phone: phone || '',
        message,
      });

      console.log(
        'ContactController: contact saved to MongoDB:',
        contact._id
      );

      // Send email after MongoDB save
      try {
        await contactService.sendContactEmail({
          name,
          email,
          phone,
          message,
        });

        console.log(
          `ContactController: email notification sent for ${email}`
        );
      } catch (emailError) {
        console.error(
          'ContactController: email notification failed:',
          emailError
        );
      }

      sendSuccess(
        res,
        contact,
        'Contact request submitted successfully',
        201
      );
    } catch (error) {
      logger.error(
        'Contact submission error:',
        error
      );

      sendError(
        res,
        'Failed to submit contact request',
        500
      );
    }
  }

  async getContacts(
    _req: Request,
    res: Response
  ): Promise<void> {
    try {
      const contacts = await Contact.find().sort({
        createdAt: -1,
      });

      sendSuccess(
        res,
        contacts,
        'Contacts retrieved successfully'
      );
    } catch (error) {
      logger.error(
        'Get contacts error:',
        error
      );

      sendError(
        res,
        'Failed to retrieve contacts',
        500
      );
    }
  }
}

export const contactController =
  new ContactController();

export default contactController;