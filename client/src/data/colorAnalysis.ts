export const colorAnalysisData = {
  personalInfo: {
    seasonalType: "Dark Autumn",
    seasonalDescription: "Deep, warm, and rich with high contrast",
    undertone: "Warm (Golden/Bronze)",
    undertoneDescription: "Your skin has warm, golden undertones that harmonize beautifully with warm-based colors"
  },

  skinToneAnalysis: {
    title: "Skin Tone Analysis",
    description: "Your skin features warm, golden undertones with a neutral-warm base. This creates a beautiful canvas for rich, warm colors.",
    characteristics: [
      "Warm, golden undertones",
      "Neutral to neutral-warm base",
      "High contrast with hair and eyes",
      "Bronze or golden glow"
    ],
    swatches: [
      { name: "Light Warm", hex: "#F5D5B8" },
      { name: "Medium Warm", hex: "#D4A574" },
      { name: "Deep Warm", hex: "#8B6F47" }
    ]
  },

  eyeColorAnalysis: {
    title: "Eye Color Analysis",
    description: "Your dark brown eyes are characteristic of the Dark Autumn palette. The depth and warmth create natural contrast with your skin.",
    characteristics: [
      "Dark brown with warm undertones",
      "High contrast with whites of eyes",
      "Possible golden or amber flecks",
      "Rich, warm appearance"
    ],
    swatches: [
      { name: "Eye Color", hex: "#5C4033" },
      { name: "Warm Brown", hex: "#8B6F47" },
      { name: "Deep Brown", hex: "#3E2723" }
    ]
  },

  hairColorAnalysis: {
    title: "Hair Color Analysis",
    description: "Your dark brown hair with warm undertones is the perfect foundation for the Dark Autumn palette. The natural warmth creates beautiful dimension.",
    characteristics: [
      "Dark brown with warm undertones",
      "Possible golden or reddish highlights in sunlight",
      "Rich, deep appearance",
      "Natural shine and warmth"
    ],
    swatches: [
      { name: "Hair Color", hex: "#3E2723" },
      { name: "Warm Highlight", hex: "#6D4C41" },
      { name: "Deep Tone", hex: "#1B1B1B" }
    ]
  },

  seasonalColorPalette: {
    title: "Dark Autumn Color Palette",
    description: "These are your most flattering colors. They harmonize with your warm undertones and create a cohesive, polished appearance.",
    primaryColors: [
      { name: "Deep Teal", hex: "#1B4D4D", rgb: "27, 77, 77" },
      { name: "Burnt Orange", hex: "#B85C3C", rgb: "184, 92, 60" },
      { name: "Burgundy", hex: "#6B2C2C", rgb: "107, 44, 44" },
      { name: "Olive Green", hex: "#556B2F", rgb: "85, 107, 47" },
      { name: "Mustard Yellow", hex: "#D4A017", rgb: "212, 160, 23" },
      { name: "Chocolate Brown", hex: "#5C4033", rgb: "92, 64, 51" },
      { name: "Warm Charcoal", hex: "#3E3E3E", rgb: "62, 62, 62" },
      { name: "Terracotta", hex: "#C85A54", rgb: "200, 90, 84" }
    ],
    neutrals: [
      { name: "Warm Cream", hex: "#F5E6D3", rgb: "245, 230, 211" },
      { name: "Beige", hex: "#D4A574", rgb: "212, 165, 116" },
      { name: "Dark Brown", hex: "#5C4033", rgb: "92, 64, 51" },
      { name: "Charcoal", hex: "#3E3E3E", rgb: "62, 62, 62" }
    ],
    colorsToAvoid: [
      { name: "Icy White", hex: "#FFFFFF", reason: "Too cool and stark" },
      { name: "Bright Pink", hex: "#FF1493", reason: "Too cool and artificial" },
      { name: "Cool Blue", hex: "#0000FF", reason: "Competes with your warmth" },
      { name: "Pastel Colors", hex: "#FFB3BA", reason: "Too light and cool" },
      { name: "Silver", hex: "#C0C0C0", reason: "Drains warmth from complexion" }
    ]
  },

  colorRecommendations: {
    clothing: {
      title: "Clothing Color Suggestions",
      description: "These colors will make your complexion glow and create a harmonious, polished appearance.",
      recommendations: [
        {
          category: "Everyday Basics",
          colors: ["Warm Cream", "Chocolate Brown", "Warm Charcoal", "Olive Green"],
          tips: "Build your wardrobe foundation with these versatile neutrals that complement your warm undertones."
        },
        {
          category: "Statement Colors",
          colors: ["Burnt Orange", "Deep Teal", "Burgundy", "Mustard Yellow"],
          tips: "These rich, warm colors will make you stand out while enhancing your natural coloring."
        },
        {
          category: "Jewel Tones",
          colors: ["Deep Teal", "Burgundy", "Terracotta"],
          tips: "Jewel tones are your secret weapon—they create depth and sophistication."
        },
        {
          category: "Avoid",
          colors: ["Icy White", "Bright Pink", "Cool Blue", "Pastel Colors"],
          tips: "These colors can wash you out or create an unflattering contrast with your warm undertones."
        }
      ]
    },

    makeup: {
      title: "Makeup Color Suggestions",
      description: "Enhance your natural beauty with makeup colors that complement your warm undertones.",
      recommendations: [
        {
          category: "Lipstick",
          colors: ["Warm Reds", "Terracotta", "Burgundy", "Warm Plum"],
          tips: "Look for warm-based reds and deep berry tones. Avoid cool pinks and cool reds."
        },
        {
          category: "Eyeshadow",
          colors: ["Warm Browns", "Copper", "Olive Green", "Deep Teal"],
          tips: "Warm metallics and earthy tones will make your eyes pop. Bronze and copper are especially flattering."
        },
        {
          category: "Blush",
          colors: ["Warm Peach", "Terracotta", "Warm Plum", "Brick Red"],
          tips: "Choose warm, earthy blush tones that enhance your natural flush without looking ashy."
        },
        {
          category: "Eyeliner",
          colors: ["Dark Brown", "Charcoal", "Deep Teal", "Bronze"],
          tips: "Warm-toned eyeliners are more flattering than pure black. Try dark brown or bronze for a softer look."
        }
      ]
    },

    hair: {
      title: "Hair Color Recommendations",
      description: "Enhance your natural hair color or explore flattering alternatives.",
      recommendations: [
        {
          category: "Natural Enhancement",
          colors: ["Copper Highlights", "Golden Highlights", "Warm Caramel"],
          tips: "Add warm-toned highlights to enhance your natural dark hair. Copper and golden tones create beautiful dimension."
        },
        {
          category: "Bold Changes",
          colors: ["Deep Burgundy", "Rich Auburn", "Warm Black"],
          tips: "If you want to change your hair color, consider warm-based reds and deep burgundies for a dramatic look."
        },
        {
          category: "Avoid",
          colors: ["Ash Brown", "Cool Blonde", "Platinum", "Cool Black"],
          tips: "Cool-toned hair colors can clash with your warm undertones. Stick to warm-based shades."
        }
      ]
    },

    jewelry: {
      title: "Jewelry & Accessory Suggestions",
      description: "Choose metals and accessories that harmonize with your warm undertones.",
      recommendations: [
        {
          category: "Best Metals",
          colors: ["Gold", "Rose Gold", "Copper", "Bronze"],
          tips: "Warm metals are your best choice. Gold, rose gold, and copper complement your warm undertones beautifully."
        },
        {
          category: "Gemstones",
          colors: ["Amber", "Topaz", "Garnet", "Turquoise"],
          tips: "Warm-toned gemstones like amber, topaz, and garnet enhance your natural coloring. Deep turquoise is also flattering."
        },
        {
          category: "Avoid",
          colors: ["Silver", "Platinum", "Cool Gemstones"],
          tips: "Silver and platinum can clash with your warm undertones. Avoid cool-toned gemstones like cool blue sapphires."
        }
      ]
    }
  },

  fashionIllustrations: {
    title: "Fashion Illustrations",
    description: "Discover how to style your Dark Autumn palette across different occasions.",
    styles: [
      {
        name: "Casual Style",
        image: "/manus-storage/casual_style_fe3b894c.png",
        description: "Relaxed and effortless with warm, earthy tones. Perfect for everyday wear.",
        outfit: "Mustard yellow oversized sweater, dark olive green cargo pants, tan leather ankle boots",
        colors: ["Mustard Yellow", "Olive Green", "Tan", "Warm Brown"]
      },
      {
        name: "Business Style",
        image: "/manus-storage/business_style_5f5ce9cc.png",
        description: "Professional and polished with rich, sophisticated colors.",
        outfit: "Deep teal tailored blazer, cream silk blouse, dark chocolate brown trousers, gold jewelry",
        colors: ["Deep Teal", "Warm Cream", "Chocolate Brown", "Gold"]
      },
      {
        name: "Evening Style",
        image: "/manus-storage/evening_style_e4cda0b7.png",
        description: "Glamorous and elegant with jewel tones and luxurious textures.",
        outfit: "Rich burgundy velvet gown, bronze heels, statement gold earrings",
        colors: ["Burgundy", "Bronze", "Gold"]
      },
      {
        name: "Weekend Style",
        image: "/manus-storage/weekend_style_88f22361.png",
        description: "Chic and comfortable with warm, earthy tones and accessible pieces.",
        outfit: "Burnt orange floral midi dress, denim jacket, brown leather sandals",
        colors: ["Burnt Orange", "Denim Blue", "Brown", "Warm Cream"]
      }
    ]
  }
};
