import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { colorAnalysisData } from "@/data/colorAnalysis";
import { Palette, Sparkles, Shirt, Gem, Scissors, Zap, Upload } from "lucide-react";
import BeforeAfterComparison from "@/components/BeforeAfterComparison";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  const {
    personalInfo,
    skinToneAnalysis,
    eyeColorAnalysis,
    hairColorAnalysis,
    seasonalColorPalette,
    colorRecommendations,
    fashionIllustrations
  } = colorAnalysisData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-amber-200/20">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent">
              Personal Color Analysis
            </h1>
          </div>
          <Link href="/analyze">
            <Button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700">
              <Upload className="w-4 h-4" />
              Get Your Analysis
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold mb-4">
            ✨ Your Seasonal Color Profile
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {personalInfo.seasonalType}
          </h2>
          <p className="text-xl text-gray-600 mb-6">
            {personalInfo.seasonalDescription}
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
            <Card className="bg-white border-amber-200">
              <CardContent className="pt-6">
                <div className="text-sm text-gray-600 mb-2">Undertone</div>
                <div className="font-semibold text-amber-900">{personalInfo.undertone}</div>
              </CardContent>
            </Card>
            <Card className="bg-white border-orange-200">
              <CardContent className="pt-6">
                <div className="text-sm text-gray-600 mb-2">Profile Type</div>
                <div className="font-semibold text-orange-900">{personalInfo.seasonalType}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Color Analysis Tabs */}
      <section className="container py-12">
        <Tabs defaultValue="skin" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-white border border-amber-200">
            <TabsTrigger value="skin" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Skin</span>
            </TabsTrigger>
            <TabsTrigger value="eyes" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">Eyes</span>
            </TabsTrigger>
            <TabsTrigger value="hair" className="flex items-center gap-2">
              <Scissors className="w-4 h-4" />
              <span className="hidden sm:inline">Hair</span>
            </TabsTrigger>
          </TabsList>

          {/* Skin Tone Analysis */}
          <TabsContent value="skin">
            <Card className="bg-white border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-600" />
                  {skinToneAnalysis.title}
                </CardTitle>
                <CardDescription>{skinToneAnalysis.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Characteristics</h4>
                  <ul className="space-y-2">
                    {skinToneAnalysis.characteristics.map((char, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-amber-600 font-bold mt-0.5">•</span>
                        {char}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Skin Tone Swatches</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {skinToneAnalysis.swatches.map((swatch, idx) => (
                      <div key={idx} className="text-center">
                        <div
                          className="w-full h-24 rounded-lg border-2 border-gray-200 mb-2 shadow-md"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <p className="text-sm font-medium text-gray-700">{swatch.name}</p>
                        <p className="text-xs text-gray-500">{swatch.hex}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Eye Color Analysis */}
          <TabsContent value="eyes">
            <Card className="bg-white border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-600" />
                  {eyeColorAnalysis.title}
                </CardTitle>
                <CardDescription>{eyeColorAnalysis.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Characteristics</h4>
                  <ul className="space-y-2">
                    {eyeColorAnalysis.characteristics.map((char, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-orange-600 font-bold mt-0.5">•</span>
                        {char}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Eye Color Swatches</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {eyeColorAnalysis.swatches.map((swatch, idx) => (
                      <div key={idx} className="text-center">
                        <div
                          className="w-full h-24 rounded-lg border-2 border-gray-200 mb-2 shadow-md"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <p className="text-sm font-medium text-gray-700">{swatch.name}</p>
                        <p className="text-xs text-gray-500">{swatch.hex}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Hair Color Analysis */}
          <TabsContent value="hair">
            <Card className="bg-white border-rose-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-rose-600" />
                  {hairColorAnalysis.title}
                </CardTitle>
                <CardDescription>{hairColorAnalysis.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Characteristics</h4>
                  <ul className="space-y-2">
                    {hairColorAnalysis.characteristics.map((char, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-rose-600 font-bold mt-0.5">•</span>
                        {char}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Hair Color Swatches</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {hairColorAnalysis.swatches.map((swatch, idx) => (
                      <div key={idx} className="text-center">
                        <div
                          className="w-full h-24 rounded-lg border-2 border-gray-200 mb-2 shadow-md"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <p className="text-sm font-medium text-gray-700">{swatch.name}</p>
                        <p className="text-xs text-gray-500">{swatch.hex}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* Seasonal Color Palette */}
      <section className="container py-12">
        <Card className="bg-white border-amber-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-amber-600" />
              {seasonalColorPalette.title}
            </CardTitle>
            <CardDescription>{seasonalColorPalette.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Primary Colors */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Primary Colors</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {seasonalColorPalette.primaryColors.map((color, idx) => (
                  <div key={idx} className="text-center">
                    <div
                      className="w-full h-20 rounded-lg border-2 border-gray-200 mb-2 shadow-md hover:shadow-lg transition-shadow"
                      style={{ backgroundColor: color.hex }}
                    />
                    <p className="text-sm font-medium text-gray-700">{color.name}</p>
                    <p className="text-xs text-gray-500">{color.hex}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Neutrals */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Neutral Colors</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {seasonalColorPalette.neutrals.map((color, idx) => (
                  <div key={idx} className="text-center">
                    <div
                      className="w-full h-20 rounded-lg border-2 border-gray-200 mb-2 shadow-md hover:shadow-lg transition-shadow"
                      style={{ backgroundColor: color.hex }}
                    />
                    <p className="text-sm font-medium text-gray-700">{color.name}</p>
                    <p className="text-xs text-gray-500">{color.hex}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Colors to Avoid */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h4 className="font-semibold text-red-900 mb-4">Colors to Avoid</h4>
              <div className="space-y-3">
                {seasonalColorPalette.colorsToAvoid.map((color, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-lg border-2 border-gray-200 flex-shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div>
                      <p className="font-medium text-red-900">{color.name}</p>
                      <p className="text-sm text-red-700">{color.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Color Recommendations */}
      <section className="container py-12">
        <div className="space-y-8">
          {/* Clothing */}
          <Card className="bg-white border-amber-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shirt className="w-5 h-5 text-amber-600" />
                {colorRecommendations.clothing.title}
              </CardTitle>
              <CardDescription>{colorRecommendations.clothing.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {colorRecommendations.clothing.recommendations.map((rec, idx) => (
                  <div key={idx} className="border-l-4 border-amber-300 pl-4 py-2">
                    <h5 className="font-semibold text-gray-900 mb-2">{rec.category}</h5>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Colors:</strong> {rec.colors.join(", ")}
                    </p>
                    <p className="text-sm text-gray-600">{rec.tips}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Makeup */}
          <Card className="bg-white border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-600" />
                {colorRecommendations.makeup.title}
              </CardTitle>
              <CardDescription>{colorRecommendations.makeup.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {colorRecommendations.makeup.recommendations.map((rec, idx) => (
                  <div key={idx} className="border-l-4 border-orange-300 pl-4 py-2">
                    <h5 className="font-semibold text-gray-900 mb-2">{rec.category}</h5>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Colors:</strong> {rec.colors.join(", ")}
                    </p>
                    <p className="text-sm text-gray-600">{rec.tips}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Hair */}
          <Card className="bg-white border-rose-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scissors className="w-5 h-5 text-rose-600" />
                {colorRecommendations.hair.title}
              </CardTitle>
              <CardDescription>{colorRecommendations.hair.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {colorRecommendations.hair.recommendations.map((rec, idx) => (
                  <div key={idx} className="border-l-4 border-rose-300 pl-4 py-2">
                    <h5 className="font-semibold text-gray-900 mb-2">{rec.category}</h5>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Colors:</strong> {rec.colors.join(", ")}
                    </p>
                    <p className="text-sm text-gray-600">{rec.tips}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Jewelry */}
          <Card className="bg-white border-amber-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gem className="w-5 h-5 text-amber-600" />
                {colorRecommendations.jewelry.title}
              </CardTitle>
              <CardDescription>{colorRecommendations.jewelry.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {colorRecommendations.jewelry.recommendations.map((rec, idx) => (
                  <div key={idx} className="border-l-4 border-amber-300 pl-4 py-2">
                    <h5 className="font-semibold text-gray-900 mb-2">{rec.category}</h5>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Colors:</strong> {rec.colors.join(", ")}
                    </p>
                    <p className="text-sm text-gray-600">{rec.tips}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Before & After Comparisons */}
      <BeforeAfterComparison />

      {/* Fashion Illustrations */}
      <section className="container py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {fashionIllustrations.title}
          </h2>
          <p className="text-gray-600">{fashionIllustrations.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {fashionIllustrations.styles.map((style, idx) => (
            <Card key={idx} className="bg-white border-amber-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{style.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{style.description}</p>
                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Outfit Details:</p>
                  <p className="text-sm text-gray-600">{style.outfit}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-700 mb-2">Colors Used:</p>
                  <div className="flex flex-wrap gap-2">
                    {style.colors.map((color, colorIdx) => (
                      <span
                        key={colorIdx}
                        className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white py-8 mt-16">
        <div className="container text-center">
          <p className="text-amber-100">
            © 2026 Personal Color Analysis. All rights reserved.
          </p>
          <p className="text-amber-200 text-sm mt-2">
            Discover your best colors and elevate your personal style.
          </p>
        </div>
      </footer>
    </div>
  );
}
