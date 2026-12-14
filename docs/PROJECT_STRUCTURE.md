# Project Structure & Component Responsibilities — ClimaNet Analytics

This document provides the complete directory layout, module boundaries, and dependency rules for **ClimaNet Analytics** (*Neural Network Models for Climate Change Forecasting Based on Multimodal Data*).

## Directory Tree

```text
climanet-analytics/
├── index.html                                    # Vite HTML entry point
├── package.json                                  # Dependencies & npm scripts
├── tsconfig.json / tsconfig.app.json             # Strict TypeScript configuration (@/* alias)
├── vite.config.ts                                # Vite bundler + Rollup vendor chunks + Vitest config
├── docs/
│   ├── architecture-diagram.svg                  # Vector system architecture diagram
│   ├── architecture-diagram.png                  # High-DPI raster architecture diagram
│   ├── PROJECT_STRUCTURE.md                      # This structural specification
│   ├── Technical_Report.md                       # 5–7 page academic technical report (Markdown)
│   └── Defense_Script_5_7_min.md                 # Bilingual EN/RU 5–7 minute oral defense guide
└── src/
    ├── main.tsx                                  # React 18 root bootstrap
    ├── index.css                                 # CSS variables (dark/light themes) & layout grid
    ├── app/                                      # Application shell & global composition root
    │   ├── App.tsx                               # Navigation shell, topbar controls & view switcher
    │   ├── AppProviders.tsx                      # Composes Redux Provider + React Context providers
    │   ├── store.ts                              # Redux Toolkit store factory (createAppStore)
    │   ├── hooks.ts                              # Typed useAppDispatch & useAppSelector hooks
    │   └── middleware/
    │       └── crossFeatureListener.ts           # Decoupled event bus (RTK createListenerMiddleware)
    ├── services/                                 # Infrastructure & Data Access Layer
    │   ├── apiClient.ts                          # Simulated REST client (latency + HTTP 503 fault injection)
    │   └── mockData/
    │       └── climateDataset.ts                 # Multimodal climate dataset (MODIS, ERA5, Stations, GHG, SST)
    ├── shared/                                   # Reusable domain-agnostic primitives
    │   ├── types/common.ts                       # Shared domain enums & API status types
    │   ├── context/
    │   │   ├── ThemeContext.tsx                  # Dark/light theme state + localStorage persistence
    │   │   ├── I18nContext.tsx                   # EN/RU bilingual localization dictionary & hook
    │   │   └── ApiConfigContext.tsx              # Live fault-injection & latency configuration
    │   ├── hooks/
    │   │   ├── useDebounce.ts                    # Debounced input hook for search filtering
    │   │   ├── useLocalStorage.ts                # Safe browser persistence hook
    │   │   ├── useAsyncRetry.ts                  # Standardized manual retry controller
    │   │   └── useTemperatureUnit.ts             # °C / K scientific anomaly conversion hook
    │   ├── components/
    │   │   ├── AsyncStateView.tsx                # Unified loading skeleton / error + retry wrapper
    │   │   ├── Card.tsx                          # Surface container
    │   │   ├── MetricCard.tsx                    # KPI display card with trend badge
    │   │   ├── Modal.tsx                         # Accessible dialog component
    │   │   └── StatusBadge.tsx                   # Semantic status indicator pill
    │   └── utils/formatters.ts                   # Modality, region & timestamp formatters
    ├── features/                                 # Independent vertical feature modules
    │   ├── auth/                                 # Authentication & researcher profile management
    │   │   ├── authTypes.ts
    │   │   ├── authApi.ts
    │   │   ├── authSlice.ts
    │   │   ├── AuthContainer.tsx                 # Smart container (Redux dispatch/selectors)
    │   │   └── AuthPresenter.tsx                 # Pure UI (LoginPresenter & ProfileEditorPresenter)
    │   ├── dashboard/                            # Global & regional KPIs, ablation & ingestion SLA
    │   │   ├── dashboardTypes.ts
    │   │   ├── dashboardApi.ts
    │   │   ├── dashboardSlice.ts
    │   │   ├── DashboardContainer.tsx
    │   │   └── DashboardPresenter.tsx
    │   ├── experiments/                          # Multimodal neural model & experiment registry
    │   │   ├── experimentsTypes.ts
    │   │   ├── experimentsApi.ts
    │   │   ├── experimentsSlice.ts
    │   │   ├── ExperimentsContainer.tsx
    │   │   ├── ExperimentsPresenter.tsx
    │   │   └── CreateExperimentModal.tsx
    │   ├── forecasting/                          # SSP trajectories, attention weights & spatial heatmap
    │   │   ├── forecastingTypes.ts
    │   │   ├── forecastingApi.ts
    │   │   ├── forecastingSlice.ts
    │   │   ├── ForecastingContainer.tsx
    │   │   └── ForecastingPresenter.tsx
    │   ├── notifications/                        # Anomaly alerts & cross-module lifecycle event feed
    │   │   ├── notificationsTypes.ts
    │   │   ├── notificationsApi.ts
    │   │   ├── notificationsSlice.ts
    │   │   ├── NotificationsContainer.tsx
    │   │   └── NotificationsPresenter.tsx
    │   └── settings/                             # Display units, locale, theme & async fault lab
    │       ├── settingsSlice.ts
    │       ├── SettingsContainer.tsx
    │       └── SettingsPresenter.tsx
    └── test/
        ├── setup.ts                              # Testing Library & ResizeObserver test setup
        └── architecture.test.tsx                 # Async state, listener bus & UI integration tests
```

## Architectural Dependency Rules

1. **Unidirectional Layering**: `app/` -> `features/` -> `shared/` & `services/`. Shared UI components and hooks never import from `features/` or `app/`.
2. **Strict Container / Presenter Separation**:
   - `*Presenter.tsx` components receive all state and callbacks via typed props and contain zero Redux or API calls.
   - `*Container.tsx` components orchestrate Redux selectors, `createAsyncThunk` dispatches, custom hooks, and route transitions.
3. **Isolated Feature Data Access**: Every feature encapsulates its REST endpoints inside `*Api.ts`, which delegates transport concerns (latency, fault injection, cloning) to `src/services/apiClient.ts`.
4. **Decoupled Cross-Feature Reactivity**: Features never mutate each other's state directly. Instead, `src/app/middleware/crossFeatureListener.ts` observes fulfilled Redux actions from `experiments` and `auth` and dispatches notifications to `notifications` and KPI counter updates to `dashboard`.
