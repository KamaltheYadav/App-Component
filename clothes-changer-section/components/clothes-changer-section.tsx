"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, User, Shirt } from "lucide-react"

export function ClothesChangerSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null)
  const [selectedDress, setSelectedDress] = useState<File | null>(null)
  const [selectedModelImage, setSelectedModelImage] = useState<string | null>(null)
  const [selectedDressImage, setSelectedDressImage] = useState<string | null>(null)

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedPhoto(file)
      setSelectedModelImage(null)
    }
  }

  const handleDressUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedDress(file)
      setSelectedDressImage(null)
    }
  }

  const handleModelSelect = (imageSrc: string) => {
    setSelectedModelImage(imageSrc)
    setSelectedPhoto(null)
  }

  const handleDressSelect = (imageSrc: string) => {
    setSelectedDressImage(imageSrc)
    setSelectedDress(null)
  }

  const modelImages = [
    "/professional-model-portrait-1.jpg",
    "/professional-model-portrait-2.jpg",
    "/professional-model-portrait-3.jpg",
    "/professional-model-portrait-4.jpg",
    "/professional-model-portrait-5.jpg",
  ]

  const dressImages = [
    "/elegant-black-dress.png",
    "/casual-white-shirt.jpg",
    "/formal-blue-suit.jpg",
    "/summer-floral-dress.png",
  ]

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-center mb-12 text-black">Change Your Clothes</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Upload Photo Card */}
        <Card className="border-2 border-black bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="mb-6">
                <div className="w-32 h-40 mx-auto border-2 border-dashed border-black rounded-lg flex items-center justify-center mb-4">
                  {selectedPhoto ? (
                    <img
                      src={URL.createObjectURL(selectedPhoto) || "/placeholder.svg"}
                      alt="Uploaded photo"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : selectedModelImage ? (
                    <img
                      src={selectedModelImage || "/placeholder.svg"}
                      alt="Selected model"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <User className="w-12 h-12 text-black" />
                  )}
                </div>

                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" id="photo-upload" />
                <label htmlFor="photo-upload">
                  <Button
                    variant="outline"
                    className="border-2 border-black text-black hover:bg-black hover:text-white transition-colors bg-transparent"
                    asChild
                  >
                    <span className="cursor-pointer flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload Your Photo
                    </span>
                  </Button>
                </label>
              </div>

              <div className="border-t-2 border-black pt-4">
                <p className="text-sm text-black mb-3">Try our models</p>
                <div className="flex justify-center gap-2">
                  {modelImages.map((src, index) => (
                    <button
                      key={index}
                      onClick={() => handleModelSelect(src)}
                      className="w-12 h-16 border border-black rounded overflow-hidden hover:border-2 transition-all"
                    >
                      <img
                        src={src || "/placeholder.svg"}
                        alt={`Model ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upload Dress Card */}
        <Card className="border-2 border-black bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="mb-6">
                <div className="w-32 h-40 mx-auto border-2 border-dashed border-black rounded-lg flex items-center justify-center mb-4">
                  {selectedDress ? (
                    <img
                      src={URL.createObjectURL(selectedDress) || "/placeholder.svg"}
                      alt="Uploaded dress"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : selectedDressImage ? (
                    <img
                      src={selectedDressImage || "/placeholder.svg"}
                      alt="Selected dress"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <Shirt className="w-12 h-12 text-black" />
                  )}
                </div>

                <input type="file" accept="image/*" onChange={handleDressUpload} className="hidden" id="dress-upload" />
                <label htmlFor="dress-upload">
                  <Button
                    variant="outline"
                    className="border-2 border-black text-black hover:bg-black hover:text-white transition-colors bg-transparent"
                    asChild
                  >
                    <span className="cursor-pointer flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload Your Dress
                    </span>
                  </Button>
                </label>
              </div>

              <div className="border-t-2 border-black pt-4">
                <p className="text-sm text-black mb-3">Don't have clothes? Try ours</p>
                <div className="flex justify-center gap-2">
                  {dressImages.map((src, index) => (
                    <button
                      key={index}
                      onClick={() => handleDressSelect(src)}
                      className="w-12 h-16 border border-black rounded overflow-hidden hover:border-2 transition-all"
                    >
                      <img
                        src={src || "/placeholder.svg"}
                        alt={`Dress ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center mt-8">
        <p className="text-xs text-gray-600 mb-2">3/3 free generations left</p>
        <Button
          className="bg-black text-white hover:bg-gray-800 border-2 border-black px-8 py-3"
          disabled={(!selectedPhoto && !selectedModelImage) || (!selectedDress && !selectedDressImage)}
        >
          Generate Style
        </Button>
      </div>
    </div>
  )
}
