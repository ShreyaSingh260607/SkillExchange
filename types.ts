
export enum TradeType {
  GIVE = 'Give',
  TAKE = 'Take'
}

export type Category = 'Coding' | 'Music' | 'Cooking' | 'Design' | 'Fitness' | 'Other';

export interface Trade {
  id: string;
  title: string;
  category: Category;
  type: TradeType;
  description: string;
  user: string;
  date: string;
  imageUrl?: string;
}

export interface ImageAnalysisResult {
  summary: string;
  tags: string[];
}
