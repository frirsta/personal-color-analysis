import { describe, it, expect, vi, beforeEach } from "vitest";
import { analyzePhotoForColors, storeAnalysisResult, processUploadedFile } from "./colorAnalysisService";
import * as llm from "./_core/llm";
import * as storage from "./storage";

// Mock the LLM and storage modules
vi.mock("./_core/llm");
vi.mock("./storage");

describe("Color Analysis Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("analyzePhotoForColors", () => {
    it("should parse AI response and return color analysis", async () => {
      const mockResponse = {
        choices: [
          {
            message: {
              content: JSON.stringify({
                seasonalType: "Warm Autumn",
                undertone: "warm",
                skinToneDescription: "Warm, golden-peachy undertones",
                eyeColorDescription: "Warm medium-brown with golden flecks",
                hairColorDescription: "Dark brown with warm undertones",
                primaryColors: [
                  { name: "Warm Gold", hex: "#D4AF37" },
                  { name: "Terracotta", hex: "#CD5C5C" },
                ],
                neutralColors: [
                  { name: "Warm Cream", hex: "#FFFDD0" },
                  { name: "Warm Beige", hex: "#F5DEB3" },
                ],
                colorsToAvoid: [
                  { name: "Cool Pink", hex: "#FFB6C1", reason: "Clashes with warm undertones" },
                ],
                recommendations: {
                  clothing: ["Warm gold tones", "Terracotta shades"],
                  makeup: ["Warm bronze", "Copper tones"],
                  hair: ["Warm brown", "Golden highlights"],
                  jewelry: ["Gold", "Rose gold"],
                },
              }),
            },
          },
        ],
      };

      vi.mocked(llm.invokeLLM).mockResolvedValue(mockResponse as any);

      const result = await analyzePhotoForColors("https://example.com/photo.jpg");

      expect(result.seasonalType).toBe("Warm Autumn");
      expect(result.undertone).toBe("warm");
      expect(result.primaryColors).toHaveLength(2);
      expect(result.recommendations.clothing).toContain("Warm gold tones");
    });

    it("should throw error if LLM response is invalid", async () => {
      vi.mocked(llm.invokeLLM).mockResolvedValue({
        choices: [{ message: { content: "Invalid JSON" } }],
      } as any);

      await expect(analyzePhotoForColors("https://example.com/photo.jpg")).rejects.toThrow(
        "Failed to analyze photo"
      );
    });

    it("should throw error if no response from LLM", async () => {
      vi.mocked(llm.invokeLLM).mockResolvedValue({
        choices: [{ message: { content: undefined } }],
      } as any);

      await expect(analyzePhotoForColors("https://example.com/photo.jpg")).rejects.toThrow(
        "Failed to analyze photo"
      );
    });
  });

  describe("storeAnalysisResult", () => {
    it("should return an analysis ID", async () => {
      const result = await storeAnalysisResult(
        1,
        {
          seasonalType: "Warm Autumn",
          undertone: "warm",
          skinToneDescription: "Test",
          eyeColorDescription: "Test",
          hairColorDescription: "Test",
          primaryColors: [],
          neutralColors: [],
          colorsToAvoid: [],
          recommendations: {
            clothing: [],
            makeup: [],
            hair: [],
            jewelry: [],
          },
        },
        "https://example.com/photo.jpg"
      );

      expect(result).toMatch(/^analysis_\d+$/);
    });
  });

  describe("processUploadedFile", () => {
    it("should upload file and return URL", async () => {
      const mockFile = new File(["test"], "photo.jpg", { type: "image/jpeg" });
      const mockStorageResult = {
        key: "color-analysis/1/123_photo.jpg",
        url: "https://storage.example.com/color-analysis/1/123_photo.jpg",
      };

      vi.mocked(storage.storagePut).mockResolvedValue(mockStorageResult as any);

      const result = await processUploadedFile(mockFile, 1);

      expect(result).toBe("https://storage.example.com/color-analysis/1/123_photo.jpg");
      expect(storage.storagePut).toHaveBeenCalled();
    });
  });
});
