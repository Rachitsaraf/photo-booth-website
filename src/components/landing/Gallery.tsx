import Image from "next/image"

const galleryImages = [
  { src: "https://placehold.co/600x400.png", alt: "Wedding party fun", hint: "wedding party" },
  { src: "https://placehold.co/400x600.png", alt: "Corporate event celebration", hint: "corporate event" },
  { src: "https://placehold.co/600x400.png", alt: "Birthday celebration", hint: "birthday celebration" },
  { src: "https://placehold.co/600x400.png", alt: "Guests posing", hint: "guests posing" },
  { src: "https://placehold.co/400x600.png", alt: "Themed party", hint: "themed party" },
  { src: "https://placehold.co/600x400.png", alt: "Fun with props", hint: "photo booth props" },
]

export default function Gallery() {
  return (
    <section id="gallery" className="w-full py-20 md:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center space-y-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline">
            Our Gallery
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            See the fun and memorable moments we've helped create.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <div key={index} className={`group relative overflow-hidden rounded-lg ${index === 1 || index === 4 ? 'md:col-span-1 md:row-span-2' : 'col-span-1'}`}>
              <Image
                src={image.src}
                alt={image.alt}
                width={index === 1 || index === 4 ? 400 : 600}
                height={index === 1 || index === 4 ? 600 : 400}
                className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                data-ai-hint={image.hint}
              />
               <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
