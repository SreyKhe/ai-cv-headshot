export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8MB
export const ACCEPTED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const BACKGROUND_OPTIONS = [
  {
    value: "light-gray",
    label: "Light gray",
    description: "Neutral studio gray — the safest default",
  },
  {
    value: "white",
    label: "White",
    description: "Clean pure white, common for official documents",
  },
  {
    value: "soft-blue-gray",
    label: "Soft blue-gray",
    description: "Subtle cool tone, popular for LinkedIn",
  },
  {
    value: "office",
    label: "Professional office",
    description: "Softly blurred modern office backdrop",
  },
] as const;

export const CLOTHING_OPTIONS = [
  {
    value: "formal-business",
    label: "Formal business",
    description: "Suit / blazer — recommended for GKS & university applications",
  },
  {
    value: "business-casual",
    label: "Business casual",
    description: "Smart collared shirt or blouse, no tie",
  },
  {
    value: "keep-original",
    label: "Keep original clothing",
    description: "Only clean up and tidy what you're already wearing",
  },
] as const;

export const EXPRESSION_OPTIONS = [
  {
    value: "natural",
    label: "Natural",
    description: "Relaxed, approachable expression",
  },
  {
    value: "slight-smile",
    label: "Slight confident smile",
    description: "Warm, professional smile",
  },
  {
    value: "neutral",
    label: "Neutral professional",
    description: "Composed, formal expression — closest to passport style",
  },
] as const;

export const CROP_OPTIONS = [
  {
    value: "square",
    label: "Square (1:1)",
    description: "LinkedIn / profile photo",
    ratio: 1,
  },
  {
    value: "4:5",
    label: "Portrait (4:5)",
    description: "Common resume photo ratio",
    ratio: 4 / 5,
  },
  {
    value: "standard",
    label: "Standard headshot (3:4)",
    description: "Typical CV / scholarship application photo",
    ratio: 3 / 4,
  },
] as const;

export const DEFAULT_SETTINGS = {
  background: "light-gray",
  clothing: "formal-business",
  expression: "neutral",
  crop: "standard",
} as const;
