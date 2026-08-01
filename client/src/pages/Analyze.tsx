import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";

export default function Analyze() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadMutation = trpc.colorAnalysis.uploadPhoto.useMutation({
    onSuccess: (data: any) => {
      setSuccess(true);
      setSelectedFile(null);
      setPreview(null);
      setError(null);
      // Redirect to results page
      window.location.href = `/results/${data.analysisId}`;
    },
    onError: (error: any) => {
      setError(error.message || "Failed to analyze photo. Please try again.");
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file (JPG, PNG, etc.)");
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB");
      return;
    }

    setSelectedFile(file);
    setError(null);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select a photo");
      return;
    }

    if (!isAuthenticated) {
      startLogin();
      return;
    }

    uploadMutation.mutate({ file: selectedFile });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      const input = fileInputRef.current;
      if (input) {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        input.files = dataTransfer.files;
        handleFileSelect({ target: input } as React.ChangeEvent<HTMLInputElement>);
      }
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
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
                <Upload className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent">
                Color Analysis
              </h1>
            </div>
          </Link>
        </div>
      </header>

      <section className="container py-12 md:py-20">
        <div className="max-w-2xl mx-auto">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get Your Personal Color Analysis
            </h2>
            <p className="text-xl text-gray-600">
              Upload a clear photo of your face and we'll analyze your skin tone, eye color, and hair color to determine your seasonal color palette.
            </p>
          </div>

          {/* Upload Card */}
          <Card className="bg-white border-amber-200 mb-8">
            <CardHeader>
              <CardTitle>Upload Your Photo</CardTitle>
              <CardDescription>
                For best results, use a clear, well-lit photo of your face with natural lighting
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Upload Area */}
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="border-2 border-dashed border-amber-300 rounded-lg p-12 text-center hover:border-amber-500 hover:bg-amber-50/50 transition-all cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Upload className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <p className="text-lg font-semibold text-gray-900 mb-2">
                  Drag and drop your photo here
                </p>
                <p className="text-sm text-gray-600">
                  or click to select a file (JPG, PNG, WebP - max 10MB)
                </p>
              </div>

              {/* Preview */}
              {preview && (
                <div className="space-y-4">
                  <div className="relative">
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-auto rounded-lg border-2 border-amber-200"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-lg">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-medium">Photo selected and ready to analyze</span>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-3 text-red-700 bg-red-50 p-4 rounded-lg">
                  <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              {/* Upload Button */}
              <Button
                onClick={handleUpload}
                disabled={!selectedFile || uploadMutation.isPending}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg font-semibold"
              >
                {uploadMutation.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing Your Photo...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5 mr-2" />
                    Analyze My Photo
                  </>
                )}
              </Button>

              {!isAuthenticated && (
                <p className="text-center text-sm text-gray-600">
                  You'll need to log in to get your analysis
                </p>
              )}
            </CardContent>
          </Card>

          {/* Tips Card */}
          <Card className="bg-amber-50 border-amber-200">
            <CardHeader>
              <CardTitle className="text-amber-900">📸 Tips for Best Results</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold">✓</span>
                  <span className="text-gray-700">Use natural daylight or soft indoor lighting</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold">✓</span>
                  <span className="text-gray-700">Face the camera directly with a neutral expression</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold">✓</span>
                  <span className="text-gray-700">Avoid heavy makeup or filters</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold">✓</span>
                  <span className="text-gray-700">Make sure your hair and face are clearly visible</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold">✓</span>
                  <span className="text-gray-700">Avoid wearing colored glasses or sunglasses</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Back Link */}
          <div className="mt-8 text-center">
            <Link href="/">
              <a className="text-amber-600 hover:text-amber-700 font-medium">
                ← Back to Home
              </a>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
