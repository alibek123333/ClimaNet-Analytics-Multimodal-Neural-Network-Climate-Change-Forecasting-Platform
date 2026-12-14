import React, { useState } from 'react';
import { Globe2, KeyRound, ShieldCheck, UserCheck } from 'lucide-react';
import { AsyncStatus } from '@/shared/types/common';
import { LoginCredentials, ResearcherRole, UserProfile } from './authTypes';
import { Card } from '@/shared/components/Card';
import { StatusBadge } from '@/shared/components/StatusBadge';

interface LoginPresenterProps {
  status: AsyncStatus;
  error: string | null;
  onLogin: (credentials: LoginCredentials) => void;
}

export const LoginPresenter: React.FC<LoginPresenterProps> = ({ status, error, onLogin }) => {
  const [email, setEmail] = useState('alibek.research@climanet.edu.kz');
  const [password, setPassword] = useState('climate2026');
  const [role, setRole] = useState<ResearcherRole>('Lead ML Researcher');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ email, password, role });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
        background:
          'radial-gradient(circle at top right, rgba(56,189,248,0.16), transparent 45%), var(--bg-canvas)',
      }}
    >
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <div
            className="brand-icon"
            style={{ width: 52, height: 52, margin: '0 auto 12px', borderRadius: 14 }}
          >
            <Globe2 size={28} />
          </div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>ClimaNet Analytics</h1>
          <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
            Multimodal Neural Network Climate Forecasting Research Platform
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
            <div>
              <label className="field-label" htmlFor="login-email">
                Researcher Email
              </label>
              <input
                id="login-email"
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="field-label" htmlFor="login-password">
                Access Passphrase
              </label>
              <input
                id="login-password"
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="field-label" htmlFor="login-role">
                Research Role
              </label>
              <select
                id="login-role"
                className="select"
                value={role}
                onChange={(e) => setRole(e.target.value as ResearcherRole)}
              >
                <option value="Lead ML Researcher">Lead ML Researcher</option>
                <option value="Climate Data Scientist">Climate Data Scientist</option>
                <option value="Atmospheric Physicist">Atmospheric Physicist</option>
              </select>
            </div>

            {error && (
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  background: 'var(--status-danger-soft)',
                  color: 'var(--status-danger)',
                  fontSize: 12.5,
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={status === 'loading'}
              style={{ width: '100%', padding: '10px 14px' }}
            >
              <KeyRound size={15} />
              {status === 'loading' ? 'Authenticating...' : 'Enter Research Workspace'}
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
};

interface ProfileEditorPresenterProps {
  user: UserProfile;
  status: AsyncStatus;
  error: string | null;
  onSave: (profile: UserProfile) => void;
}

export const ProfileEditorPresenter: React.FC<ProfileEditorPresenterProps> = ({
  user,
  status,
  error,
  onSave,
}) => {
  const [fullName, setFullName] = useState(user.fullName);
  const [institution, setInstitution] = useState(user.institution);
  const [role, setRole] = useState<ResearcherRole>(user.role);
  const [topic, setTopic] = useState(user.dissertationTopic);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...user, fullName, institution, role, dissertationTopic: topic });
  };

  return (
    <Card
      title="Researcher Profile & Dissertation Metadata"
      subtitle="Managed by Auth feature slice (src/features/auth) with persisted role metadata"
      actions={<StatusBadge label={user.role} tone="purple" />}
    >
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
        <div className="grid-2">
          <div>
            <label className="field-label" htmlFor="prof-name">
              Full Name
            </label>
            <input
              id="prof-name"
              className="input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="prof-role">
              Academic Role
            </label>
            <select
              id="prof-role"
              className="select"
              value={role}
              onChange={(e) => setRole(e.target.value as ResearcherRole)}
            >
              <option value="Lead ML Researcher">Lead ML Researcher</option>
              <option value="Climate Data Scientist">Climate Data Scientist</option>
              <option value="Atmospheric Physicist">Atmospheric Physicist</option>
            </select>
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="prof-inst">
            Institution / Lab
          </label>
          <input
            id="prof-inst"
            className="input"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="field-label" htmlFor="prof-topic">
            Dissertation Topic
          </label>
          <input
            id="prof-topic"
            className="input"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />
        </div>

        {error && (
          <div style={{ color: 'var(--status-danger)', fontSize: 12.5 }}>{error}</div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
            <ShieldCheck size={14} color="var(--status-success)" />
            Authenticated as {user.email}
          </span>
          <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
            <UserCheck size={14} />
            {status === 'loading' ? 'Saving...' : 'Update Profile'}
          </button>
        </div>
      </form>
    </Card>
  );
};
