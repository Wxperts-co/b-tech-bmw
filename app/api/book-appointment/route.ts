import { handleFormPost } from "@/lib/form-api";
import { appointmentFormSchema } from "@/lib/form-schemas";
import { sendAppointmentFormEmails } from "@/lib/mailer";

export async function POST(request: Request) {
  return handleFormPost(
    request,
    appointmentFormSchema,
    sendAppointmentFormEmails
  );
}
