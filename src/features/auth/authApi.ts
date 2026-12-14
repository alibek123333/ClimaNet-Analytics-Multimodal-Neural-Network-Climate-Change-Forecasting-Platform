import { simulatedRestRequest } from '@/services/apiClient';
import { LoginCredentials, UserProfile } from './authTypes';

const DEFAULT_USER: UserProfile = {
  id: 'usr-alibek-01',
  fullName: 'Alibek S.',
  email: 'alibek.research@climanet.edu.kz',
  role: 'Lead ML Researcher',
  institution: 'Graduate School of Computer Science & Climate AI',
  dissertationTopic:
    'Neural Network Models for Climate Change Forecasting Based on Multimodal Data',
};

export const authApi = {
  login: (credentials: LoginCredentials): Promise<UserProfile> =>
    simulatedRestRequest(
      'POST /api/auth/login',
      () => {
        if (!credentials.email.includes('@') || credentials.password.length < 4) {
          throw new Error('Invalid credentials: email must be valid and password ≥ 4 characters.');
        }
        return {
          ...DEFAULT_USER,
          email: credentials.email,
          role: credentials.role,
          fullName: credentials.email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        };
      },
      { allowFail: true, customLatencyMs: 280 }
    ),

  updateProfile: (profile: UserProfile): Promise<UserProfile> =>
    simulatedRestRequest('PATCH /api/auth/profile', () => profile),

  getDefaultUser: (): UserProfile => ({ ...DEFAULT_USER }),
};
