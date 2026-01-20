
export interface SafetyEvent {
  id: string;
  category: string;
  activity: string;
  hazardDescription: string;
  nearMissScenario: string;
  mitigationSteps: string[];
  riskLevel: 'Low' | 'Medium' | 'High';
}

export enum SafetyCategory {
  HOME = 'Home & Kitchen',
  OFFICE = 'Office & Workplace',
  COMMUTE = 'Commuting & Travel',
  OUTDOOR = 'Outdoor & Recreational',
  ELECTRONICS = 'Electronics & Charging'
}

export interface UserFeedback {
  id: string;
  username: string;
  comment: string;
  rating: number;
  date: string;
}
