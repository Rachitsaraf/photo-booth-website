import Image from "next/image"

const galleryImages = [
  { src: "/images/gallery/img1.png", alt: "Wedding party fun", hint: "wedding party", isVertical: false },
  { src: "/images/gallery/img2.png", alt: "Corporate event celebration", hint: "corporate event", isVertical: false },
  { src: "/images/gallery/img3.png", alt: "Birthday celebration", hint: "birthday celebration", isVertical: false },
  { src: "/images/gallery/img4.jpg", alt: "Photo booth strip", hint: "photo booth", isVertical: true },
  { src: "/images/gallery/img5.jpg", alt: "Friends in formal wear", hint: "friends group", isVertical: true },
  { src: "/images/gallery/img6.jpg", alt: "Friends group celebration", hint: "friends celebration", isVertical: true }, // added new img6
]

export default function Gallery() {
  return (
    <section id="gallery" className="w-full py-20 md:py-28 bg-white">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center space-y-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline text-gray-900">
            Our Gallery
          </h2>
          <p className="max-w-2xl text-lg text-gray-600 md:text-xl">
            See the fun and memorable moments we've helped create.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-md bg-white hover:shadow-xl transition-shadow duration-300"
            >
              <div className="aspect-[3/2] sm:aspect-[4/3] md:aspect-[4/3] bg-white flex items-center justify-center relative">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className={`transition-transform duration-300 ease-in-out group-hover:scale-105 rounded-xl ${
                    image.isVertical ? "object-contain" : "object-cover"
                  }`}
                  data-ai-hint={image.hint}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority={index === galleryImages.length - 1} // prioritize latest image
                />
              </div>
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
