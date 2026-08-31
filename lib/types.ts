import type {
  BACKGROUND_OPTIONS,
  CLOTHING_OPTIONS,
  EXPRESSION_OPTIONS,
  CROP_OPTIONS,
} from "./constants";

export type BackgroundValue = (typeof BACKGROUND_OPTIONS)[number]["value"];
export type ClothingValue = (typeof CLOTHING_OPTIONS)[number]["value"];
export type ExpressionValue = (typeof EXPRESSION_OPTIONS)[number]["value"];
export type CropValue = (typeof CROP_OPTIONS)[number]["value"];

export interface HeadshotSettings {
  background: BackgroundValue;
  clothing: ClothingValue;
  expression: ExpressionValue;
  crop: CropValue;
}

export type WizardStep = "upload" | "customize" | "generating" | "result";
