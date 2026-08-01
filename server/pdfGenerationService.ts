import { PDFDocument, rgb } from "pdf-lib";
import type { ColorAnalysisResult } from "./colorAnalysisService";

/**
 * Generate a personalized PDF color swatch guide from analysis results
 */
export async function generateColorSwatchPDF(
  analysis: ColorAnalysisResult,
  userName: string
): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([612, 792]); // Letter size: 8.5" x 11"
  
  const { width, height } = page.getSize();
  const margin = 40;
  const contentWidth = width - 2 * margin;
  let yPosition = height - margin;

  // Helper function to draw text
  const drawText = (
    text: string,
    size: number,
    bold: boolean = false,
    color: [number, number, number] = [0, 0, 0]
  ) => {
    const fontSize = size;
    page.drawText(text, {
      x: margin,
      y: yPosition,
      size: fontSize,
      color: rgb(color[0] / 255, color[1] / 255, color[2] / 255),
      maxWidth: contentWidth,
      lineHeight: fontSize * 1.2,
    });
    yPosition -= fontSize * 1.5;
  };

  // Helper function to draw color swatches
  const drawColorSwatches = (
    colors: Array<{ name: string; hex: string }>,
    columnsPerRow: number = 4
  ) => {
    const swatchSize = contentWidth / columnsPerRow - 10;
    let colorIndex = 0;

    while (colorIndex < colors.length) {
      let columnsThisRow = 0;
      let xStart = margin;

      while (columnsThisRow < columnsPerRow && colorIndex < colors.length) {
        const color = colors[colorIndex];
        const hexColor = color.hex.replace("#", "");
        const r = parseInt(hexColor.substring(0, 2), 16);
        const g = parseInt(hexColor.substring(2, 4), 16);
        const b = parseInt(hexColor.substring(4, 6), 16);

        // Draw color swatch
        page.drawRectangle({
          x: xStart,
          y: yPosition - swatchSize,
          width: swatchSize,
          height: swatchSize,
          color: rgb(r / 255, g / 255, b / 255),
          borderColor: rgb(0.8, 0.8, 0.8),
          borderWidth: 1,
        });

        // Draw color name and hex code
        page.drawText(color.name, {
          x: xStart,
          y: yPosition - swatchSize - 20,
          size: 10,
          color: rgb(0.2, 0.2, 0.2),
          maxWidth: swatchSize,
        });

        page.drawText(color.hex, {
          x: xStart,
          y: yPosition - swatchSize - 35,
          size: 8,
          color: rgb(0.5, 0.5, 0.5),
          maxWidth: swatchSize,
        });

        xStart += swatchSize + 10;
        columnsThisRow++;
        colorIndex++;
      }

      yPosition -= swatchSize + 60;

      // Add new page if needed
      if (colorIndex < colors.length && yPosition < margin + 100) {
        page = pdfDoc.addPage([612, 792]);
        yPosition = height - margin;
      }
    }
  };

  // Title
  drawText(`${userName}'s Personal Color Analysis`, 24, true, [210, 105, 30]);
  yPosition -= 10;

  // Seasonal Type
  drawText(`Seasonal Type: ${analysis.seasonalType}`, 16, true, [139, 69, 19]);
  drawText(`Undertone: ${analysis.undertone}`, 12, false, [100, 100, 100]);
  yPosition -= 10;

  // Skin Tone Analysis
  drawText("Skin Tone Analysis", 14, true, [210, 105, 30]);
  drawText(analysis.skinToneDescription, 10, false, [50, 50, 50]);
  yPosition -= 10;

  // Eye Color Analysis
  drawText("Eye Color Analysis", 14, true, [210, 105, 30]);
  drawText(analysis.eyeColorDescription, 10, false, [50, 50, 50]);
  yPosition -= 10;

  // Hair Color Analysis
  drawText("Hair Color Analysis", 14, true, [210, 105, 30]);
  drawText(analysis.hairColorDescription, 10, false, [50, 50, 50]);
  yPosition -= 20;

  // Primary Colors Section
  drawText("Primary Colors", 14, true, [210, 105, 30]);
  yPosition -= 10;
  drawColorSwatches(analysis.primaryColors, 4);
  yPosition -= 20;

  // Neutral Colors Section
  drawText("Neutral Colors", 14, true, [210, 105, 30]);
  yPosition -= 10;
  drawColorSwatches(analysis.neutralColors, 4);
  yPosition -= 20;

  // Colors to Avoid Section
  drawText("Colors to Avoid", 14, true, [210, 105, 30]);
  yPosition -= 10;

  for (const color of analysis.colorsToAvoid) {
    const hexColor = color.hex.replace("#", "");
    const r = parseInt(hexColor.substring(0, 2), 16);
    const g = parseInt(hexColor.substring(2, 4), 16);
    const b = parseInt(hexColor.substring(4, 6), 16);

    // Draw small color swatch
    page.drawRectangle({
      x: margin,
      y: yPosition - 20,
      width: 30,
      height: 30,
      color: rgb(r / 255, g / 255, b / 255),
      borderColor: rgb(0.8, 0.8, 0.8),
      borderWidth: 1,
    });

    // Draw text
    page.drawText(`${color.name} - ${color.reason}`, {
      x: margin + 40,
      y: yPosition - 10,
      size: 10,
      color: rgb(0.2, 0.2, 0.2),
      maxWidth: contentWidth - 40,
    });

    yPosition -= 40;

    // Add new page if needed
    if (yPosition < margin + 100) {
      page = pdfDoc.addPage([612, 792]);
      yPosition = height - margin;
    }
  }

  // Recommendations Section
  yPosition -= 10;
  drawText("Color Recommendations", 14, true, [210, 105, 30]);
  yPosition -= 10;

  // Clothing Recommendations
  drawText("Clothing Colors:", 12, true, [100, 100, 100]);
  for (const rec of analysis.recommendations.clothing) {
    drawText(`• ${rec}`, 10, false, [50, 50, 50]);
  }
  yPosition -= 10;

  // Makeup Recommendations
  drawText("Makeup Colors:", 12, true, [100, 100, 100]);
  for (const rec of analysis.recommendations.makeup) {
    drawText(`• ${rec}`, 10, false, [50, 50, 50]);
  }
  yPosition -= 10;

  // Hair Recommendations
  drawText("Hair Colors:", 12, true, [100, 100, 100]);
  for (const rec of analysis.recommendations.hair) {
    drawText(`• ${rec}`, 10, false, [50, 50, 50]);
  }
  yPosition -= 10;

  // Jewelry Recommendations
  drawText("Jewelry & Accessories:", 12, true, [100, 100, 100]);
  for (const rec of analysis.recommendations.jewelry) {
    drawText(`• ${rec}`, 10, false, [50, 50, 50]);
  }

  // Generate PDF bytes
  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}
