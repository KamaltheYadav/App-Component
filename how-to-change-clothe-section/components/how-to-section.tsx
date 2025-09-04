import Image from "next/image"

export default function HowToSection() {
  const steps = [
    {
      title: "Upload Your Photo",
      description:
        "Upload the person photo on which you want to try on the clothes. If you don't have any faces, you can use our model.",
      image: "/person-uploading-photo-interface.jpg",
    },
    {
      title: "Upload Your Dress Photo",
      description:
        "Similarly upload your clothes photo. Upload the photo of lower body dress, upper body dress, or any dress you want to try on.",
      image: "/clothing-upload-interface-with-dress-items.jpg",
    },
    {
      title: "Change the Clothe",
      description:
        "Click on the change clothe button, it will change your clothes within few seconds. You can change your clothes for free for 3 times.",
      image: "/ai-processing-clothes-change-with-button-interface.jpg",
    },
    {
      title: "Download Your Photo",
      description:
        "Now your photo is generated that you can view there. Plus, you can even download your generated image for free.",
      image: "/download-interface-with-generated-photo-result.jpg",
    },
  ]

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-black mb-12">
          How to Change Clothes With ChangeClotheAI?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="bg-gray-50 rounded-lg mb-4 border border-gray-200 overflow-hidden">
                <Image
                  src={step.image || "/placeholder.svg"}
                  alt={step.title}
                  width={200}
                  height={200}
                  className="w-full h-48 object-cover"
                />
              </div>

              <h3 className="text-xl font-semibold text-black mb-3">{step.title}</h3>

              <p className="text-gray-700 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
