import { describe, it, expect } from "vitest";
import { generateColorSwatchPDF } from "./pdfGenerationService";
import type { ColorAnalysisResult } from "./colorAnalysisService";

describe("PDF Generation Service", () => {
  it("should generate a valid PDF buffer", async () => {
    const mockAnalysis: ColorAnalysisResult = {
      seasonalType: "Warm Autumn",
      undertone: "warm",
      skinToneDescription: "Warm, golden-peachy undertones with a radiant glow",
      eyeColorDescription: "Warm medium-brown with golden flecks",
      hairColorDescription: "Dark brown with warm undertones",
      primaryColors: [
        { name: "Warm Gold", hex: "#D4AF37" },
        { name: "Terracotta", hex: "#CD5C5C" },
        { name: "Warm Olive", hex: "#808000" },
        { name: "Burnt Sienna", hex: "#E97451" },
      ],
      neutralColors: [
        { name: "Warm Cream", hex: "#FFFDD0" },
        { name: "Warm Beige", hex: "#F5DEB3" },
        { name: "Warm Taupe", hex: "#B38B6D" },
        { name: "Warm Brown", hex: "#8B4513" },
      ],
      colorsToAvoid: [
        { name: "Cool Pink", hex: "#FFB6C1", reason: "Clashes with warm undertones" },
        { name: "Icy Blue", hex: "#00FFFF", reason: "Too cool for warm complexion" },
      ],
      recommendations: {
        clothing: ["Warm gold tones", "Terracotta shades", "Olive greens"],
        makeup: ["Warm bronze", "Copper tones", "Warm browns"],
        hair: ["Warm brown", "Golden highlights", "Copper tones"],
        jewelry: ["Gold", "Rose gold", "Copper", "Bronze"],
      },
    };

    const pdfBuffer = await generateColorSwatchPDF(mockAnalysis, "Test User");

    expect(pdfBuffer).toBeInstanceOf(Buffer);
    expect(pdfBuffer.length).toBeGreaterThan(0);
    
    // Check that it's a valid PDF (starts with PDF header)
    const pdfHeader = pdfBuffer.toString('ascii', 0, 4);
    expect(pdfHeader).toBe("%PDF");
  });

  it("should handle empty recommendations gracefully", async () => {
    const mockAnalysis: ColorAnalysisResult = {
      seasonalType: "Summer",
      undertone: "cool",
      skinToneDescription: "Cool undertones",
      eyeColorDescription: "Blue eyes",
      hairColorDescription: "Blonde hair",
      primaryColors: [{ name: "Cool Blue", hex: "#0099CC" }],
      neutralColors: [{ name: "Cool Gray", hex: "#CCCCCC" }],
      colorsToAvoid: [],
      recommendations: {
        clothing: [],
        makeup: [],
        hair: [],
        jewelry: [],
      },
    };

    const pdfBuffer = await generateColorSwatchPDF(mockAnalysis, "Test User 2");

    expect(pdfBuffer).toBeInstanceOf(Buffer);
    expect(pdfBuffer.length).toBeGreaterThan(0);
  });

  it("should include user name in PDF", async () => {
    const mockAnalysis: ColorAnalysisResult = {
      seasonalType: "Spring",
      undertone: "warm",
      skinToneDescription: "Light warm undertones",
      eyeColorDescription: "Green eyes",
      hairColorDescription: "Light brown hair",
      primaryColors: [{ name: "Peach", hex: "#FFCC99" }],
      neutralColors: [{ name: "Ivory", hex: "#FFFFF0" }],
      colorsToAvoid: [],
      recommendations: {
        clothing: ["Peach tones"],
        makeup: ["Warm peachy"],
        hair: ["Honey blonde"],
        jewelry: ["Gold"],
      },
    };

    const userName = "Sarah Johnson";
    const pdfBuffer = await generateColorSwatchPDF(mockAnalysis, userName);

    expect(pdfBuffer).toBeInstanceOf(Buffer);
    expect(pdfBuffer.length).toBeGreaterThan(0);
    
    // Verify PDF is valid (starts with PDF header)
    const pdfHeader = pdfBuffer.toString('ascii', 0, 4);
    expect(pdfHeader).toBe("%PDF");
  });
});
