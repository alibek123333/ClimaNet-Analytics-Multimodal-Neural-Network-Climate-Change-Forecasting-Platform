import React from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { loginResearcher, updateResearcherProfile } from './authSlice';
import { LoginPresenter, ProfileEditorPresenter } from './AuthPresenter';
import { LoginCredentials, UserProfile } from './authTypes';

/**
 * Container component for Authentication Login Flow.
 */
export const AuthLoginContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((state) => state.auth);

  const handleLogin = (credentials: LoginCredentials) => {
    void dispatch(loginResearcher(credentials));
  };

  return <LoginPresenter status={status} error={error} onLogin={handleLogin} />;
};

/**
 * Container component for Researcher Profile Management inside Settings.
 */
export const AuthProfileContainer: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user, status, error } = useAppSelector((state) => state.auth);

  if (!user) return null;

  const handleSave = (profile: UserProfile) => {
    void dispatch(updateResearcherProfile(profile));
  };

  return (
    <ProfileEditorPresenter
      user={user}
      status={status}
      error={error}
      onSave={handleSave}
    />
  );
};
