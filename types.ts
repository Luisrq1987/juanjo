import React from 'react';

export type SectionId = 
  | 'intro' 
  | 'objectives' 
  | 'task' 
  | 'process' 
  | 'resources' 
  | 'evaluation' 
  | 'conclusion' 
  | 'quiz'
  | 'ai-assistant';

export interface NavItem {
  id: SectionId;
  label: string;
  icon: React.ReactNode;
}

export enum QuestionType {
  MULTIPLE_CHOICE = 'multiple_choice',
  TRUE_FALSE = 'true_false',
  DRAG_DROP = 'drag_drop', // Simplified as category sorting
  MATCHING = 'matching'
}

export interface Question {
  id: number;
  type: QuestionType;
  question: string;
  options?: string[]; // For MCQ
  correctAnswer?: string | boolean | Record<string, string>; 
  pairs?: { left: string; right: string }[]; // For Matching
  items?: { id: string; content: string; category: string }[]; // For Drag/Drop sorting
  categories?: string[]; // For Drag/Drop sorting
}

export interface RubricCriteria {
  criteria: string;
  excellent: string;
  good: string;
  sufficient: string;
  insufficient: string;
}