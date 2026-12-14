import { AsyncStatus } from '@/shared/types/common';

export type ResearcherRole =
  | 'Lead ML Researcher'
  | 'Climate Data Scientist'
  | 'Atmospheric Physicist';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  role: ResearcherRole;
  institution: string;
  dissertationTopic: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role: ResearcherRole;
}

export interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  status: AsyncStatus;
  error: string | null;
}
