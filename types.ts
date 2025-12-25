
export interface ServiceModel {
  id: string;
  title: string;
  category: string;
  basePrice: number;
  description: string;
  requirements: string[];
  requiresExternalApproval?: boolean;
  jurisdiction?: 'Free Zone' | 'Mainland' | 'Offshore';
  timeline?: string;
  authority?: string;
}

export interface DocumentModel {
  id: string;
  title: string;
  type: 'pdf' | 'jpg' | 'png';
  category: 'License' | 'Legal' | 'Visa' | 'Contract';
  uploadDate: string;
  fileSize: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  recommendation?: {
    type: string;
    title: string;
    jurisdiction: string;
    estimated_cost: string;
    timeline: string;
    features: string[];
  };
}

export interface User {
  email: string;
  displayName: string;
}

export interface ComplianceCard {
  id: string;
  title: string;
  status: 'Upcoming' | 'On Track' | 'Completed' | 'Action Required';
  description: string;
  dueDate: string;
  actionText: string;
}

export interface OngoingProcess {
  id: string;
  title: string;
  status: string;
  date: string;
  type: 'setup' | 'visa' | 'bank';
  progress: number;
}
