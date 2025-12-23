
export interface LabTest {
  name: string;
  fullName: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'Normal' | 'Slightly Abnormal' | 'Critically Abnormal' | 'Unknown';
  // English content
  whatItIsEn: string;
  reasonsEn: string;
  actionEn: string;
  foodEn: string;
  // Roman Urdu content
  whatItIsRu: string;
  reasonsRu: string;
  actionRu: string;
  foodRu: string;
}

export interface ReportAnalysis {
  patientName?: string;
  reportDate?: string;
  isCritical: boolean;
  // English Summary
  overallSummaryEn: string;
  nextStepsEn: string;
  criticalMessageEn?: string;
  // Roman Urdu Summary
  overallSummaryRu: string;
  nextStepsRu: string;
  criticalMessageRu?: string;
  
  tests: LabTest[];
}

export interface FileData {
  base64: string;
  mimeType: string;
}
