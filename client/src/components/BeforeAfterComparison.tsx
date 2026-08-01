import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface ComparisonItem {
  title: string;
  description: string;
  image: string;
  avoidColors: string[];
  flatteningColors: string[];
  impact: string[];
}

const comparisons: ComparisonItem[] = [
  {
    title: "Cool White + Cool Pink vs. Warm Gold + Terracotta",
    description: "See how cool tones wash you out compared to warm, harmonious colors",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663167477155/SiQdvSarNiMfZbjCShhFf5/before_after_warm_gold-URUMX2MAJAopHpE8nMysiv.webp",
    avoidColors: ["Cool White", "Cool Pink"],
    flatteningColors: ["Warm Gold", "Terracotta"],
    impact: [
      "Cool colors drain your natural glow",
      "Skin appears dull and washed out",
      "Features look less defined"
    ]
  },
  {
    title: "Cool Blue vs. Warm Olive + Bronze",
    description: "Cool blue clashes with your warm undertones, while warm olive enhances them",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663167477155/SiQdvSarNiMfZbjCShhFf5/before_after_cool_blue-FaAZDNrL6k6LeEYnqyFU6h.webp",
    avoidColors: ["Cool Blue"],
    flatteningColors: ["Warm Olive", "Bronze"],
    impact: [
      "Drains warmth from your skin",
      "Makes skin look ashy and tired",
      "Emphasizes dark circles"
    ]
  },
  {
    title: "Silver vs. Gold Jewelry",
    description: "The right metal makes all the difference in how your complexion glows",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663167477155/SiQdvSarNiMfZbjCShhFf5/before_after_silver_jewelry-HhWZJ4ZQpEEtqGvyDybd3q.webp",
    avoidColors: ["Silver"],
    flatteningColors: ["Gold"],
    impact: [
      "Silver washes out warm undertones",
      "Gold enhances natural radiance",
      "Gold brings out skin luminosity"
    ]
  },
  {
    title: "Cool Pastel Pink vs. Warm Coral + Peachy Makeup",
    description: "Warm tones create radiance while cool pastels make you look washed out",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663167477155/SiQdvSarNiMfZbjCShhFf5/before_after_warm_coral-Adq2Sbd7YwDtxtF937vV4r.webp",
    avoidColors: ["Cool Pastel Pink"],
    flatteningColors: ["Warm Coral", "Peachy Makeup"],
    impact: [
      "Cool tones wash out natural color",
      "Skin looks flat and lifeless",
      "Warm tones bring out natural glow"
    ]
  }
];

export default function BeforeAfterComparison() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? comparisons.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === comparisons.length - 1 ? 0 : prev + 1));
  };

  const current = comparisons[currentIndex];

  return (
    <section className="container py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Before & After Color Comparisons
        </h2>
        <p className="text-gray-600">
          See the dramatic difference between colors that work for you versus colors to avoid
        </p>
        <a
          href="/manus-storage/warm_autumn_color_swatch_guide_f42e32d9.pdf"
          download="Warm_Autumn_Color_Swatch_Guide.pdf"
          className="mt-4 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
        >
          Download Warm Autumn Color Swatch Guide
        </a>
      </div>

      <Card className="bg-white border-amber-200 overflow-hidden">
        <CardContent className="p-0">
          <div className="relative">
            {/* Main Image */}
            <div className="w-full">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-auto"
              />
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              aria-label="Previous comparison"
            >
              <ChevronLeft className="w-6 h-6 text-gray-900" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              aria-label="Next comparison"
            >
              <ChevronRight className="w-6 h-6 text-gray-900" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-4 py-2 rounded-full text-sm font-medium">
              {currentIndex + 1} / {comparisons.length}
            </div>
          </div>

          {/* Details Section */}
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{current.title}</h3>
            <p className="text-gray-600 mb-6">{current.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Avoid Section */}
              <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
                <h4 className="font-semibold text-red-900 mb-3 flex items-center gap-2">
                  <span className="text-xl">✗</span> Colors to Avoid
                </h4>
                <div className="space-y-2 mb-4">
                  {current.avoidColors.map((color, idx) => (
                    <p key={idx} className="text-red-800 font-medium">
                      {color}
                    </p>
                  ))}
                </div>
              </div>

              {/* Flattering Section */}
              <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                  <span className="text-xl">✓</span> Flattering Colors
                </h4>
                <div className="space-y-2 mb-4">
                  {current.flatteningColors.map((color, idx) => (
                    <p key={idx} className="text-green-800 font-medium">
                      {color}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Impact Points */}
            <div className="mt-8 bg-amber-50 border border-amber-200 p-6 rounded-lg">
              <h4 className="font-semibold text-amber-900 mb-4">Why This Matters</h4>
              <ul className="space-y-2">
                {current.impact.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-amber-900">
                    <span className="text-amber-600 font-bold mt-0.5">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Carousel Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {comparisons.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === currentIndex
                ? "bg-amber-600 w-8"
                : "bg-amber-200 w-2 hover:bg-amber-400"
            }`}
            aria-label={`Go to comparison ${idx + 1}`}
          />
        ))}
      </div>

      {/* Quick Tips */}
      <Card className="mt-12 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
        <CardHeader>
          <CardTitle className="text-amber-900">💡 Quick Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-amber-900 mb-2">When Shopping:</h4>
              <ul className="space-y-2 text-amber-900 text-sm">
                <li>• Hold colors up to your face in natural light</li>
                <li>• Notice how your skin tone changes</li>
                <li>• Choose colors that make you look awake and glowing</li>
                <li>• Avoid colors that make you look tired or ashy</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-amber-900 mb-2">For Makeup:</h4>
              <ul className="space-y-2 text-amber-900 text-sm">
                <li>• Always test in natural light</li>
                <li>• Look for warm undertones in all products</li>
                <li>• Warm metallics (gold, copper) are your friends</li>
                <li>• Your eyes will sparkle in the right colors</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
