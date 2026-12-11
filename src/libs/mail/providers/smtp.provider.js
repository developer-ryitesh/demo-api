import nodemailer from "nodemailer";
import ENV from "#/config/env.js";

class SMTPProvider {
   transporter = nodemailer.createTransport({
      host: ENV.SMPT_HOST,
      port: ENV.SMPT_PORT,
      secure: Number(ENV.SMPT_PORT) === 465,
      auth: {
         user: ENV.SMPT_MAIL,
         pass: ENV.SMPT_PASSWORD,
      },
   });

   async send(options) {
      return this.transporter.sendMail({
         from: ENV.SMPT_MAIL,
         ...options,
      });
   }
}

export default new SMTPProvider();
