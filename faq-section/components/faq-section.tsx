export function FAQSection() {
  const faqs = [
    {
      question: "What is cloth change AI?",
      answer:
        "Cloth change AI is a tool that lets you upload your photo and virtually swap outfits. It helps you preview styles before buying.",
    },
    {
      question: "Does cloth change AI really work?",
      answer:
        "Yes. The AI uses smart technology to map clothes onto your photo in a realistic way. The better the photo quality, the better the results.",
    },
    {
      question: "How accurate are the virtual clothes swaps?",
      answer:
        "Most results look very natural, especially with clear, front-facing photos. Simple outfits work best, while loose or complex designs may vary.",
    },
    {
      question: "What photos work best with cloth change AI?",
      answer:
        "Use a clear photo of yourself with good lighting and a plain background. For clothes, upload images that show the outfit clearly.",
    },
    {
      question: "Do I need special equipment or skills?",
      answer:
        "No special skills are required. All you need is a phone or computer to upload photos—our AI does the rest automatically.",
    },
    {
      question: "Are there limits to how many times I can change outfits?",
      answer:
        "With ClothChangeAI, you can try up to three outfit changes for free. More options may be available with premium features.",
    },
    {
      question: "Where do people use cloth change AI?",
      answer:
        "People use it to try on clothes before shopping online, experiment with new looks, or create styled content for social media.",
    },
    {
      question: "Is it safe to upload my photos?",
      answer:
        "Yes. Your photos are secure, used only for generating results, and then automatically removed from our system.",
    },
    {
      question: "Can I change just the color of an outfit?",
      answer:
        "Yes. You can upload a clothing photo and change its color or style to see how it looks before making a choice.",
    },
    {
      question: "Does cloth change AI work for all body types?",
      answer: "Yes. Our AI is built to adapt to different body shapes, making virtual try-ons inclusive and realistic.",
    },
  ]

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-black mb-4 text-balance">Frequently Asked Questions</h2>
      </div>

      <div className="space-y-8">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-gray-200 pb-8 last:border-b-0">
            <h3 className="text-xl font-semibold text-black mb-3 text-pretty">{faq.question}</h3>
            <p className="text-gray-700 leading-relaxed text-pretty">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
