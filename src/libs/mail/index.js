import path from "node:path";
import ejs from "ejs";

import ENV from "#/config/env.js";
import SMTPProvider from "./providers/smtp.provider.js";
import ResendProvider from "./providers/resend.provider.js";

class Mail {
   provider = {
      resend: ResendProvider,
      smtp: SMTPProvider,
   }[ENV.MAIL_PROVIDER];

   async renderTemplate(template, data = {}) {
      const filePath = path.join(process.cwd(), "src/libs/mail/templates", `${template}.ejs`);
      return ejs.renderFile(filePath, data);
   }

   async send(options) {
      const html = options.template ? await this.renderTemplate(options.template, options.data) : options.html;
      return this.provider.send({
         to: options.to,
         subject: options.subject,
         html,
         text: options.text,
      });
   }
}

export default new Mail();
