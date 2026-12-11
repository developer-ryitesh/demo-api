import { Resend } from "resend";
import ENV from "#/config/env.js";

class ResendProvider {
   resend = new Resend(ENV.RESEND_API_KEY);

   async send(options) {
      const { data, error } = await this.resend.emails.send({
         from: ENV.SMPT_MAIL,
         to: options.to,
         subject: options.subject,
         html: options.html,
         text: options.text,
      });
      if (error) {
         throw new Error(error.message);
      }
      return data;
   }
}

export default new ResendProvider();
