"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"

const sections = [
  {
    id: "outfit-planning",
    title: "Outfit Planning",
    content:
      "No more running to stores or buying and returning outfits repeatedly to find the perfect fit for events like weddings or parties. Collect all the dresses you like and see how they look on you instantly.",
    image: "/elegant-woman-trying-on-different-dresses-for-wedd.jpg",
  },
  {
    id: "content-creation",
    title: "Content Creation",
    content:
      "Easily try on and download multiple images with different outfits for your social media. No need to rent or buy dozens of dresses for each post. Now you can have fresh photos with new outfits every day without spending a fortune.",
    image: "/social-media-influencer-creating-content-with-mult.jpg",
  },
  {
    id: "risk-free-experiment",
    title: "Risk-Free Experiment",
    content:
      "With ClotheChangeAI, you can explore bold or dramatic changes without worrying. Try hundreds of outfits virtually and find the best styles that suit you—completely risk-free.",
    image: "/person-experimenting-with-bold-fashion-styles-and-.jpg",
  },
  {
    id: "model-preview",
    title: "Model Preview",
    content:
      "Businesses can preview their clothes on different models—use your own model or choose from our selection, all for free. No need to spend thousands on photoshoots.",
    image: "/fashion-business-showcasing-clothes-on-diverse-mod.jpg",
  },
  {
    id: "time-cost-saving",
    title: "Time and Cost Saving",
    content:
      "Save both time and money. You can use models from anywhere in the world without making them publicly available. For example, hire a model from China, get their photo, and see your clothing on them instantly.",
    image: "/global-fashion-collaboration-with-international-mo.jpg",
  },
]

export default function WhyChangeClothesSection() {
  const [activeSection, setActiveSection] = useState(sections[0].id)
  const [currentImage, setCurrentImage] = useState(sections[0].image)
  const [isImageLoading, setIsImageLoading] = useState(false)
  const titleRefs = useRef<{ [key: string]: HTMLElement | null }>({})
  const containerRef = useRef<HTMLDivElement>(null)
  const h2TitleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!h2TitleRef.current) return

        const h2Rect = h2TitleRef.current.getBoundingClientRect()
        const h2Bottom = h2Rect.bottom

        const intersectingSections = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => {
            const sectionId = entry.target.getAttribute("data-title-id")
            const titleRect = entry.boundingClientRect
            return {
              id: sectionId,
              top: titleRect.top,
              bottom: titleRect.bottom,
              distanceFromH2: Math.abs(titleRect.top - h2Bottom),
              isAboveH2: titleRect.top < h2Bottom,
              isNearH2: titleRect.top >= h2Bottom - 30 && titleRect.top <= h2Bottom + 30,
            }
          })
          .filter((section) => section.id)

        if (intersectingSections.length > 0) {
          let targetSection = null

          const nearH2Section = intersectingSections.find((section) => section.isNearH2)

          if (nearH2Section) {
            targetSection = nearH2Section
          } else {
            const currentIndex = sections.findIndex((s) => s.id === activeSection)

            const sortedSections = intersectingSections
              .map((section) => ({
                ...section,
                index: sections.findIndex((s) => s.id === section.id),
              }))
              .sort((a, b) => a.index - b.index)

            for (const section of sortedSections) {
              if (section.top <= h2Bottom + 100 && section.bottom >= h2Bottom - 50) {
                targetSection = section
                break
              }
            }

            if (!targetSection) {
              targetSection = intersectingSections.reduce((closest, current) =>
                current.distanceFromH2 < closest.distanceFromH2 ? current : closest,
              )
            }
          }

          if (targetSection && targetSection.id && targetSection.id !== activeSection) {
            setActiveSection(targetSection.id)
            const sectionData = sections.find((s) => s.id === targetSection.id)
            if (sectionData) {
              setIsImageLoading(true)
              setTimeout(() => {
                setCurrentImage(sectionData.image)
                setIsImageLoading(false)
              }, 150)
            }
          }
        }
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: "0px 0px 0px 0px",
      },
    )

    Object.values(titleRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      observer.disconnect()
    }
  }, [activeSection])

  const currentSection = sections.find((s) => s.id === activeSection)

  return (
    <section className="bg-white text-black py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="lg:flex lg:gap-16">
          <div className="lg:sticky lg:top-16 lg:h-fit lg:w-1/2">
            <div className="mb-6">
              <h2 ref={h2TitleRef} className="text-4xl lg:text-5xl font-bold mb-4 text-balance">
                Why Change Clothes Online?
              </h2>
              <p className="text-lg text-gray-600 mb-6 text-pretty">
                Discover how changing clothes virtually can make your life simpler, easier, and more fun.
              </p>
            </div>

            <div className="hidden lg:block mb-6">
              <div className="relative overflow-hidden rounded-lg">
                <div
                  className={`transition-all duration-500 ease-out ${isImageLoading ? "opacity-0 scale-105" : "opacity-100 scale-100"}`}
                >
                  <img
                    src={currentImage || "/placeholder.svg"}
                    alt="Feature demonstration"
                    key={currentImage}
                    className="w-full h-80 object-cover transform transition-transform duration-700 ease-out hover:scale-105"
                  />
                </div>
                <div
                  className={`absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-md shadow-sm transition-all duration-300 ease-out ${isImageLoading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
                >
                  <h3 className="text-lg font-bold text-black">{currentSection?.title}</h3>
                </div>
              </div>
            </div>

            <div className="hidden lg:grid grid-cols-2 gap-4">
              <Button className="bg-black text-white hover:bg-gray-800 px-8 py-3 w-full">Try Now</Button>
              <Button
                variant="outline"
                className="border-black text-black hover:bg-black hover:text-white px-8 py-3 bg-transparent w-full"
              >
                See Pricing
              </Button>
            </div>
          </div>

          <div ref={containerRef} className="space-y-3 lg:space-y-4 mt-8 lg:mt-0 lg:w-1/2 lg:pr-4">
            <div className="hidden lg:block h-16"></div>
            {sections.map((section, index) => (
              <div
                key={section.id}
                className={`min-h-[280px] lg:min-h-[300px] transition-all duration-500 ease-out transform ${
                  activeSection === section.id
                    ? "shadow-lg bg-white border border-gray-100 rounded-xl p-6 scale-[1.02]"
                    : "p-6 hover:shadow-sm rounded-xl bg-gray-50/30 hover:scale-[1.01]"
                }`}
              >
                <div className="lg:hidden mb-4">
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src={section.image || "/placeholder.svg"}
                      alt={section.title}
                      className="w-full h-48 object-cover transition-transform duration-300 ease-out hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-md shadow-sm transition-all duration-200 ease-out hover:shadow-md">
                      <h4 className="text-sm font-bold text-black">{section.title}</h4>
                    </div>
                  </div>
                </div>

                <h3
                  ref={(el) => {
                    titleRefs.current[section.id] = el
                  }}
                  data-title-id={section.id}
                  className="text-2xl lg:text-3xl font-bold mb-3 transition-colors duration-300 ease-out"
                >
                  {section.title}
                </h3>
                <p className="text-gray-700 leading-relaxed text-pretty transition-colors duration-300 ease-out">
                  {section.content}
                </p>
              </div>
            ))}
            <div className="h-[1000px] lg:h-[1000px]"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
