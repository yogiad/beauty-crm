// lib/recommendations.ts
export const getRecommendation = (skinCondition: string) => {
  const map: Record<string, { service: string; product: string }> = {
    Acne: {
      service: "Salicylic Acid Peel",
      product: "Anti-Acne Serum",
    },
    Dry: {
      service: "Hydrating Facial",
      product: "Rich Moisturizer",
    },
    Oily: {
      service: "Clay Mask Treatment",
      product: "Oil-Control Toner",
    },
    Sensitive: {
      service: "Gentle Soothing Facial",
      product: "Calming Cream",
    },
    Aging: {
      service: "Collagen Boost Treatment",
      product: "Retinol Night Cream",
    },
    Combination: {
      service: "Balancing Facial",
      product: "Dual-Action Cleanser",
    },
  };
  return map[skinCondition] || { service: "Consultation", product: "None" };
};