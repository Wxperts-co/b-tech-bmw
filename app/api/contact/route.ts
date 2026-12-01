import { handleFormPost } from "@/lib/form-api";
import { contactFormSchema } from "@/lib/form-schemas";
import { sendContactFormEmails } from "@/lib/mailer";

export async function POST(request: Request) {
  return handleFormPost(request, contactFormSchema, sendContactFormEmails);
}
