"use server";

import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import { type ContactFormState, contactFormSchema } from "@/lib/contact-validations";

const ses = new SESv2Client({ region: "us-east-1" });

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

export async function submitContactMessage(
	_prevState: ContactFormState,
	formData: FormData,
): Promise<ContactFormState> {
	const success: ContactFormState = {
		status: "success",
		message: "Message received. I will review your note and get back to you shortly.",
	};
	// The form's hidden honeypot field: a bot gets the same answer and nothing is sent
	if (formData.get("hp_field")) {
		console.warn("[Contact Action] Honeypot field filled in; message dropped.");
		return success;
	}

	const rawData = {
		name: formData.get("name")?.toString() || "",
		email: formData.get("email")?.toString() || "",
		message: formData.get("message")?.toString() || "",
	};

	const validationResult = contactFormSchema.safeParse(rawData);

	if (!validationResult.success) {
		const fieldErrors = validationResult.error.flatten().fieldErrors;
		return {
			status: "error",
			message: "Please check the highlighted fields below and correct any errors.",
			fieldErrors,
		};
	}

	const { name, email, message } = validationResult.data;

	const toEmail = process.env.CONTACT_EMAIL;
	// Must equal CONTACT_FROM_ADDRESS in the infrastructure repo: the IAM role may send only as that address
	const fromEmail = process.env.CONTACT_FROM;

	if (!toEmail || !fromEmail) {
		console.warn(
			"[Contact Action] CONTACT_EMAIL or CONTACT_FROM not configured in environment. Simulating successful submission in development.",
		);
		return success;
	}

	const safeName = escapeHtml(name);
	const safeEmail = escapeHtml(email);
	const safeMessage = escapeHtml(message);

	try {
		await ses.send(
			new SendEmailCommand({
				FromEmailAddress: fromEmail,
				Destination: { ToAddresses: [toEmail] },
				ReplyToAddresses: [email],
				Content: {
					Simple: {
						Subject: { Data: `[Portfolio Contact] New message from ${name}` },
						Body: {
							Text: { Data: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}` },
							Html: {
								Data: `
        <div style="font-family: sans-serif; max-width: 600px; padding: 24px; border: 1px solid #eaeaea; border-radius: 8px;">
          <h2 style="color: #10b981; margin-top: 0;">New Contact Inquiry</h2>
          <p><strong>From:</strong> ${safeName} (&lt;<a href="mailto:${safeEmail}">${safeEmail}</a>&gt;)</p>
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 16px 0;" />
          <h4 style="margin-bottom: 8px; color: #333;">Message:</h4>
          <p style="white-space: pre-wrap; line-height: 1.6; color: #444;">${safeMessage}</p>
        </div>
      `,
							},
						},
					},
				},
			}),
		);

		return success;
	} catch (error: unknown) {
		console.error("[Contact Action] SES error:", error);
		return {
			status: "error",
			message:
				"An unexpected error occurred while sending your message. Please try again or email me directly.",
		};
	}
}
