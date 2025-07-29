"use server"

import { z } from "zod"
import nodemailer from "nodemailer"

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  eventType: z.string({ required_error: "Please select an event type." }),
  eventDate: z.date({ required_error: "Please select an event date." }),
  location: z.string().min(3, { message: "Event location is required." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(500, { message: "Message must be less than 500 characters." })
    .optional()
    .or(z.literal('')),
})

export async function submitContactForm(values: z.infer<typeof contactFormSchema>) {
  const validatedFields = contactFormSchema.safeParse(values)

  if (!validatedFields.success) {
    console.error("Form validation failed:", validatedFields.error.flatten().fieldErrors)
    return {
      success: false,
      message: "Invalid form data. Please check your entries and try again.",
    }
  }

  const { name, email, phone, eventType, eventDate, location, message } = validatedFields.data

  // IMPORTANT: For this to work, you must create a .env.local file in the root of your project
  // and add the following lines:
  // GMAIL_EMAIL="your_email@gmail.com"
  // GMAIL_APP_PASS="your_gmail_app_password"
  // To get an App Password, go to your Google Account -> Security -> 2-Step Verification -> App passwords.
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_EMAIL,
      pass: process.env.GMAIL_APP_PASS,
    },
  })

  const mailOptions = {
    from: process.env.GMAIL_EMAIL,
    to: process.env.GMAIL_EMAIL, // Sending to yourself
    subject: `New Booking Inquiry from ${name} for a ${eventType}`,
    html: `
      <h2>New Event Booking Inquiry</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Event Type:</strong> ${eventType}</p>
      <p><strong>Event Date:</strong> ${eventDate.toLocaleDateString()}</p>
      <p><strong>Location:</strong> ${location}</p>
      <p><strong>Additional Notes:</strong></p>
      <p>${message || "None"}</p>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    return {
      success: true,
      message: "Thank you for your message! We will get back to you soon.",
    }
  } catch (error) {
    console.error("Failed to send email:", error)
    // Providing a more specific error message for debugging
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred"
    return {
      success: false,
      message: `Something went wrong on our end. Please try again later. (Error: ${errorMessage})`,
    }
  }
}
