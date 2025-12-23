
import { GoogleGenAI, Type } from "@google/genai";
import { ReportAnalysis, FileData } from "../types.ts";

const API_KEY = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : "";
const ai = new GoogleGenAI({ apiKey: API_KEY || "" });

const SCHEMA = {
  type: Type.OBJECT,
  properties: {
    patientName: { type: Type.STRING },
    isCritical: { type: Type.BOOLEAN },
    overallSummaryEn: { type: Type.STRING },
    overallSummaryRu: { type: Type.STRING },
    nextStepsEn: { type: Type.STRING },
    nextStepsRu: { type: Type.STRING },
    tests: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          fullName: { type: Type.STRING },
          value: { type: Type.STRING },
          unit: { type: Type.STRING },
          referenceRange: { type: Type.STRING },
          status: { type: Type.STRING, enum: ['Normal', 'Slightly Abnormal', 'Critically Abnormal'] },
          whatItIsEn: { type: Type.STRING },
          actionEn: { type: Type.STRING },
          whatItIsRu: { type: Type.STRING },
          actionRu: { type: Type.STRING }
        }
      }
    }
  },
  required: ["isCritical", "overallSummaryEn", "overallSummaryRu", "nextStepsEn", "nextStepsRu", "tests"]
};

export async function analyzeReport(fileData: FileData): Promise<ReportAnalysis> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{
      parts: [
        { text: "Analyze this medical report in detail. Provide info in English and Roman Urdu." },
        { inlineData: { data: fileData.base64, mimeType: fileData.mimeType } }
      ]
    }],
    config: {
      responseMimeType: "application/json",
      responseSchema: SCHEMA
    }
  });
  return JSON.parse(response.text || "{}");
}
