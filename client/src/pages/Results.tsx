import { useParams, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Palette, Sparkles, Shirt, Gem, Scissors, Zap, Download, ArrowLeft, Loader2 } from "lucide-react";

export default function Results() {
  const { id } = useParams();

  // TODO: Fetch analysis results from API using the analysis ID
  // For now, show a loading state
  const isLoading = true;
  const analysis = null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-amber-600 mx-auto mb-4" />
          <p className="text-lg font-semibold text-gray-900">Analyzing your photo...</p>
          <p className="text-gray-600 mt-2">This may take a moment</p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-amber-200/20">
          <div className="container py-4">
            <Link href="/">
              <Button variant="ghost" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </header>

        <section className="container py-12 flex items-center justify-center min-h-[60vh]">
          <Card className="bg-white border-amber-200">
            <CardContent className="pt-6">
              <p className="text-gray-600">Analysis not found. Please try uploading a new photo.</p>
              <Link href="/analyze">
                <Button className="mt-4 bg-amber-600 hover:bg-amber-700">
                  Upload New Photo
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-amber-200/20">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent">
                Your Color Analysis
              </h1>
            </div>
          </Link>
          <Link href="/analyze">
            <Button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700">
              <Download className="w-4 h-4" />
              New Analysis
            </Button>
          </Link>
        </div>
      </header>

      {/* Results Content */}
      <section className="container py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold mb-4">
              ✨ Your Seasonal Color Profile
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {analysis?.seasonalType || "Loading..."}
            </h2>
            <p className="text-xl text-gray-600">
              Personalized color recommendations based on your unique features
            </p>
          </div>

          {/* Color Analysis Tabs */}
          <Tabs defaultValue="skin" className="w-full mb-8">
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

            {/* Skin Analysis */}
            <TabsContent value="skin">
              <Card className="bg-white border-amber-200">
                <CardHeader>
                  <CardTitle>Skin Tone Analysis</CardTitle>
                  <CardDescription>Your unique skin characteristics</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{analysis?.skinToneDescription}</p>
                  <div className="grid grid-cols-3 gap-4">
                    {analysis?.primaryColors?.slice(0, 3).map((color, idx) => (
                      <div key={idx} className="text-center">
                        <div
                          className="w-full h-20 rounded-lg border-2 border-gray-200 mb-2"
                          style={{ backgroundColor: color.hex }}
                        />
                        <p className="text-sm font-medium">{color.name}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Eyes Analysis */}
            <TabsContent value="eyes">
              <Card className="bg-white border-orange-200">
                <CardHeader>
                  <CardTitle>Eye Color Analysis</CardTitle>
                  <CardDescription>Your eye color characteristics</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{analysis?.eyeColorDescription}</p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Hair Analysis */}
            <TabsContent value="hair">
              <Card className="bg-white border-rose-200">
                <CardHeader>
                  <CardTitle>Hair Color Analysis</CardTitle>
                  <CardDescription>Your hair color characteristics</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{analysis?.hairColorDescription}</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Color Palette */}
          <Card className="bg-white border-amber-200 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-amber-600" />
                Your Color Palette
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Primary Colors</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {analysis?.primaryColors?.map((color, idx) => (
                    <div key={idx} className="text-center">
                      <div
                        className="w-full h-20 rounded-lg border-2 border-gray-200 mb-2"
                        style={{ backgroundColor: color.hex }}
                      />
                      <p className="text-sm font-medium">{color.name}</p>
                      <p className="text-xs text-gray-500">{color.hex}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Neutral Colors</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {analysis?.neutralColors?.map((color, idx) => (
                    <div key={idx} className="text-center">
                      <div
                        className="w-full h-20 rounded-lg border-2 border-gray-200 mb-2"
                        style={{ backgroundColor: color.hex }}
                      />
                      <p className="text-sm font-medium">{color.name}</p>
                      <p className="text-xs text-gray-500">{color.hex}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <div className="space-y-8">
            <Card className="bg-white border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shirt className="w-5 h-5 text-amber-600" />
                  Clothing Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis?.recommendations?.clothing?.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-amber-600 font-bold">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-orange-600" />
                  Makeup Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis?.recommendations?.makeup?.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-orange-600 font-bold">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-rose-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-rose-600" />
                  Hair Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis?.recommendations?.hair?.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-rose-600 font-bold">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gem className="w-5 h-5 text-amber-600" />
                  Jewelry & Accessories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis?.recommendations?.jewelry?.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-amber-600 font-bold">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center mt-12">
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
            <Link href="/analyze">
              <Button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700">
                <Download className="w-4 h-4" />
                Get Another Analysis
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
