"use server"

import { z } from "zod"

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  eventDate: z.date({ required_error: "Please select an event date." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(500, { message: "Message must be less than 500 characters." }),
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

  try {
    // In a real application, you would use a service like Nodemailer, Resend, or SendGrid here.
    // This is a simulation.
    console.log("Simulating email sending with data:", validatedFields.data)
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log("Email sent successfully (simulation).")

    return {
      success: true,
      message: "Thank you for your message! We will get back to you soon.",
    }
  } catch (error) {
    console.error("Failed to send email:", error)
    return {
      success: false,
      message: "Something went wrong. Please try again later.",
    }
  }
}
