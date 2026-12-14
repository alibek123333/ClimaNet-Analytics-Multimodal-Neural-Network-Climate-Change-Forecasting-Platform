import { createListenerMiddleware } from '@reduxjs/toolkit';
import {
  createExperiment,
  deleteExperiment,
  updateExperimentStatus,
} from '@/features/experiments/experimentsSlice';
import { pushNotification } from '@/features/notifications/notificationsSlice';
import { syncExperimentsCount } from '@/features/dashboard/dashboardSlice';
import { updateResearcherProfile } from '@/features/auth/authSlice';

/**
 * Decoupled Cross-Feature Communication Bus using Redux Toolkit Listener Middleware.
 * Feature slices never import each other directly; instead, domain lifecycle events
 * from Experiments or Auth trigger side-effects in Notifications and Dashboard here.
 */
export const crossFeatureListener = createListenerMiddleware();

crossFeatureListener.startListening({
  actionCreator: createExperiment.fulfilled,
  effect: (action, listenerApi) => {
    const exp = action.payload;
    const state = listenerApi.getState() as { experiments: { items: unknown[] } };
    listenerApi.dispatch(syncExperimentsCount(state.experiments.items.length));
    listenerApi.dispatch(
      pushNotification({
        title: `New Multimodal Model Registered: ${exp.name}`,
        message: `${exp.fusionStrategy} architecture targeting ${exp.targetRegion} (${exp.scenario}) queued with ${exp.modalities.length} modalities.`,
        severity: 'success',
        source: 'experiments',
      })
    );
  },
});

crossFeatureListener.startListening({
  actionCreator: updateExperimentStatus.fulfilled,
  effect: (action, listenerApi) => {
    const exp = action.payload;
    listenerApi.dispatch(
      pushNotification({
        title: `Model Lifecycle Updated: ${exp.name}`,
        message: `Transitioned to "${exp.status.toUpperCase()}" (${exp.epochsCompleted}/${exp.totalEpochs} epochs, RMSE ${exp.rmse.toFixed(2)}°C).`,
        severity: exp.status === 'deployed' ? 'success' : 'info',
        source: 'experiments',
      })
    );
  },
});

crossFeatureListener.startListening({
  actionCreator: deleteExperiment.fulfilled,
  effect: (action, listenerApi) => {
    const state = listenerApi.getState() as { experiments: { items: unknown[] } };
    listenerApi.dispatch(syncExperimentsCount(state.experiments.items.length));
    listenerApi.dispatch(
      pushNotification({
        title: 'Experiment Removed from Registry',
        message: `Experiment ID ${action.payload} was deleted and dashboard KPIs were synchronized.`,
        severity: 'warning',
        source: 'experiments',
      })
    );
  },
});

crossFeatureListener.startListening({
  actionCreator: updateResearcherProfile.fulfilled,
  effect: (action, listenerApi) => {
    listenerApi.dispatch(
      pushNotification({
        title: 'Researcher Profile Updated',
        message: `Saved profile settings for ${action.payload.fullName} (${action.payload.role}).`,
        severity: 'info',
        source: 'auth',
      })
    );
  },
});
