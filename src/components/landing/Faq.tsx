import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is included in your photo booth packages?",
    answer:
      "Our standard packages include unlimited photo sessions, a variety of fun props, a professional attendant, instant prints or digital sharing, and a custom photo template designed for your event.",
  },
  {
    question: "How much space do you need for the photo booth?",
    answer:
      "For most of our booths (DSLR and Selfie), a 10x10 feet area is ideal. For the 360 booth, we recommend a slightly larger area, about 12x12 feet, to ensure safety and the best experience for your guests.",
  },
  {
    question: "Can we customize the photo prints with our event logo or theme?",
    answer:
      "Absolutely! We work with you to create a custom photo template that includes your names, event date, logo, or any specific theme colors and graphics you want.",
  },
  {
    question: "Do you provide props?",
    answer:
      "Yes, we have a wide selection of high-quality props, including hats, glasses, signs, and themed items. We can also source or create custom props to match your event's theme for an additional fee.",
  },
  {
    question: "How long does it take to set up?",
    answer:
      "Our team typically arrives 60-90 minutes before the scheduled start time to ensure everything is set up, tested, and ready to go. This setup time is included and does not cut into your rental period.",
  },
  {
    question: "Is there an attendant with the photo booth?",
    answer:
      "Yes, a friendly and professional attendant is always present to assist your guests, manage the props, and ensure the photo booth runs smoothly throughout your event.",
  },
]

export default function Faq() {
  return (
    <section id="faq" className="w-full py-20 md:py-28">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="flex flex-col items-center space-y-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline">
            Frequently Asked Questions
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            Have questions? We have answers. Here are some of the most common inquiries we receive.
          </p>
        </div>
        <div className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
