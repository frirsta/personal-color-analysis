"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Palette, Sparkles, Shirt, Gem, Scissors, Zap, Download, ArrowLeft, Loader2 } from "lucide-react";
import { useParams, useLocation } from "wouter";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";

export default function Results() {
  const [isDownloading, setIsDownloading] = useState(false);

  // Get analysis from location state or fetch from API
  // Note: Analysis data is passed via navigation state
  const analysis = typeof window !== 'undefined' ? (window as any).__analysisData : null;

  const downloadPDFMutation = trpc.colorAnalysis.downloadPDF.useMutation();

  const handleDownloadPDF = async () => {
    if (!analysis) {
      toast.error("No analysis data available");
      return;
    }

    setIsDownloading(true);
    try {
      const result = await downloadPDFMutation.mutateAsync({
        analysis,
        userName: "My Color Analysis",
      });

      if (result.success && result.pdf) {
        // Convert base64 to blob
        const binaryString = atob(result.pdf);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: "application/pdf" });

        // Create download link
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Color_Analysis_${analysis.seasonalType.replace(/\s+/g, "_")}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        toast.success("PDF downloaded successfully!");
      }
    } catch (error) {
      console.error("Error downloading PDF:", error);
      toast.error("Failed to download PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const isLoading = !analysis;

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
            <p className="text-xl text-gray-600 mb-8">
              Personalized color recommendations based on your unique features
            </p>

            {/* Prominent Download PDF Button */}
            <Button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 mx-auto mb-8"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating PDF...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Download Your Color Guide
                </>
              )}
            </Button>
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
                    {analysis?.primaryColors?.slice(0, 3).map((color: any, idx: number) => (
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
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Primary Colors</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {analysis?.primaryColors?.map((color: any, idx: number) => (
                      <div key={idx} className="text-center">
                        <div
                          className="w-full h-20 rounded-lg border-2 border-gray-200 mb-2 shadow-md hover:shadow-lg transition-shadow"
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
                    {analysis?.neutralColors?.map((color: any, idx: number) => (
                      <div key={idx} className="text-center">
                        <div
                          className="w-full h-20 rounded-lg border-2 border-gray-200 mb-2 shadow-md hover:shadow-lg transition-shadow"
                          style={{ backgroundColor: color.hex }}
                        />
                        <p className="text-sm font-medium">{color.name}</p>
                        <p className="text-xs text-gray-500">{color.hex}</p>
                      </div>
                    ))}
                  </div>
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
                  {analysis?.recommendations?.clothing?.map((rec: string, idx: number) => (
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
                  {analysis?.recommendations?.makeup?.map((rec: string, idx: number) => (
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
                  {analysis?.recommendations?.hair?.map((rec: string, idx: number) => (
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
                  {analysis?.recommendations?.jewelry?.map((rec: string, idx: number) => (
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2 w-full sm:w-auto">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
            <Button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 w-full sm:w-auto"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Download PDF
                </>
              )}
            </Button>
            <Link href="/analyze">
              <Button className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 w-full sm:w-auto">
                <Sparkles className="w-4 h-4" />
                Get Another Analysis
              </Button>
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-16 text-center text-gray-600">
            <p className="text-sm">
              💡 Tip: Download your color guide and take it shopping to find clothes that make you look your best!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
