import { sendEmail } from './email.service';

export class ContactService {
  async sendContactEmail(data: {
    name: string;
    email: string;
    phone?: string;
    message: string;
  }): Promise<void> {
    console.log(
      'ContactService: preparing contact email'
    );

    await sendEmail({
      subject: `New Contact Request - ${data.name}`,

      text: `
New Contact Request - EagleEye Solution

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}

Message:
${data.message}

Submitted At: ${new Date().toLocaleString()}
      `,
    });

    console.log(
      'ContactService: contact email sent successfully'
    );
  }
}

export const contactService =
  new ContactService();

export default contactService;