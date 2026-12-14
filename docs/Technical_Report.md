# Technical Report — Assignment 1: Design and Implementation of a Modular Frontend Application Architecture

**Application:** ClimaNet Analytics — Multimodal Neural Network Climate Change Forecasting Platform  
**Master's Dissertation Topic:** *Neural Network Models for Climate Change Forecasting Based on Multimodal Data* (*Нейросетевые модели прогнозирования изменения климата на основе мультимодальных данных*)  
**Topic:** Modern SPA Architecture, Component Design Patterns, State Management, and Dependency Injection  
**Learning Outcome:** LO1 | **Weight:** 20 Points  

---

## 1. Executive Summary

Modern climate forecasting research increasingly relies on deep multimodal neural networks that fuse heterogeneous spatiotemporal observations—including satellite remote sensing imagery (MODIS/Sentinel-3), atmospheric reanalysis grids (ECMWF ERA5), ground meteorological station telemetry (Kazhydromet/WMO), greenhouse gas concentration columns (TROPOMI CO₂/CH₄), and oceanic sea-surface temperature indices (NOAA OISST/ENSO). Managing neural model experiments, comparing multimodal architectures against unimodal baselines, inspecting cross-modal attention weights, and monitoring data ingestion health requires a scalable, maintainable Single-Page Application (SPA) frontend.

This technical report documents the architectural design, implementation, asynchronous state management, and comparative evaluation of **ClimaNet Analytics**, built using **React 18**, **TypeScript (strict mode)**, **Vite**, **Redux Toolkit (RTK)**, **React Context API**, and **Recharts**. The system applies a **Feature-Based Modular Architecture** combined with the **Container/Presenter pattern**, an isolated **REST Data Access Layer**, and a decoupled **Redux Listener Middleware** event bus across six independent functional modules (`auth`, `dashboard`, `experiments`, `forecasting`, `notifications`, and `settings`).

---

## 2. Task 1: Architectural Design

### 2.1 Functional Requirements Analysis

To bridge modern SPA architecture principles with the dissertation domain, the platform fulfills six core functional requirements:

| Module | Functional Scope | Primary Domain Entities |
|---|---|---|
| **Authentication & Profile (`auth`)** | Researcher login/logout, role assignment (`Lead ML Researcher`, `Climate Data Scientist`, `Atmospheric Physicist`), and editable dissertation metadata. | `UserProfile`, `LoginCredentials`, `AuthState` |
| **Dashboard & Analytics (`dashboard`)** | Regional vs. global temperature anomaly KPIs (Central Asia warming at 1.28× global rate), multimodal vs. unimodal RMSE ablation chart, and 5-modality data ingestion SLA monitor. | `DashboardSummary`, `ModalityMetadata`, `ModelBenchmarkPoint` |
| **Neural Experiments & Model Registry (`experiments`)** | Full CRUD lifecycle for multimodal neural architectures (`ClimaFusion-Transformer v3`, `HydroConvLSTM-GNN`, `SatERA5-PINN v2`, `Unimodal ERA5-BiLSTM`), debounced search, status filtering, and lifecycle state transitions (`queued → training → evaluating → deployed → archived`). | `ClimateExperiment`, `CreateExperimentPayload`, `FusionStrategy` |
| **Climate Forecast & Explainability (`forecasting`)** | Interactive 2015–2050 surface temperature anomaly trajectories across IPCC CMIP6 scenarios (`SSP1-2.6`, `SSP2-4.5`, `SSP5-8.5`) and four target regions, 95% confidence envelopes, unimodal baseline overlay, cross-modal attention bar chart, and spatial anomaly heatmap grid. | `ForecastQuery`, `ForecastResponse`, `ModalityAttentionWeight`, `SpatialAnomalyCell` |
| **Alerts & Cross-Module Telemetry (`notifications`)** | Categorized anomaly and model lifecycle alerts (`critical`, `warning`, `success`, `info`) with unread badge counter, severity filtering, mark-as-read, and dismissal. | `SystemNotification`, `NotificationSeverity` |
| **Workspace Settings & Fault Lab (`settings`)** | Theme mode (Dark/Light), bilingual localization (EN/RU), scientific temperature unit switching (°C / K), and runtime REST API latency/fault injection controls for live verification. | `SettingsState`, `ApiRuntimeConfig` |

### 2.2 Selected Architectural Patterns

1. **Feature-Based (Vertical Slice) Architecture (`src/features/*`)**: Every functional domain co-locates its TypeScript contracts (`*Types.ts`), data access adapter (`*Api.ts`), Redux state slice (`*Slice.ts`), smart container (`*Container.tsx`), and stateless UI presenter (`*Presenter.tsx`). This ensures high cohesion within each feature and minimizes merge conflicts when multiple researchers or frontend engineers work concurrently.
2. **Container / Presenter Pattern**:
   - **Containers** connect to Redux (`useAppSelector`, `useAppDispatch`), trigger async thunks in `useEffect`, apply custom hooks (`useDebounce`), and compose event handlers.
   - **Presenters** are pure functions of typed props with zero knowledge of Redux or REST endpoints, making them trivial to reuse, style, and unit-test.
3. **Hybrid Global State Management (Redux Toolkit + Context API)**:
   - **Redux Toolkit** manages structured, frequently changing domain data and asynchronous workflows (`auth`, `dashboard`, `experiments`, `forecasting`, `notifications`, `settings`) with predictable immutable updates via Immer and DevTools traceability.
   - **React Context API** encapsulates low-frequency cross-cutting UI and runtime environment concerns (`ThemeContext`, `I18nContext`, `ApiConfigContext`), avoiding unnecessary Redux boilerplate for theme/locale toggles.
4. **Decoupled Cross-Feature Event Bus (`createListenerMiddleware`)**: Rather than creating circular imports between feature slices, `src/app/middleware/crossFeatureListener.ts` reacts to domain actions (such as `createExperiment.fulfilled` or `updateExperimentStatus.fulfilled`) and dispatches updates to `notifications` and `dashboard`.
5. **Isolated Service / Repository Layer (`src/services/apiClient.ts`)**: All transport mechanics (network delay simulation, deep cloning for immutability, HTTP 503 error injection) are centralized behind `simulatedRestRequest<T>()`, ensuring that migrating to a FastAPI/PyTorch inference backend requires modifying only the `services/` and `*Api.ts` layers without touching UI components.

### 2.3 System Architecture Diagram

![ClimaNet Analytics Modular System Architecture](./architecture-diagram.png)

**Unidirectional Dependency Flow:**
- `src/app/` composes providers, registers feature reducers/middleware, and renders the top-level shell.
- `src/features/*` depends downward on `src/shared/` and `src/services/`, never upward on `src/app/` UI or sideways on sibling feature internals.
- `src/shared/` contains zero business-domain API calls or feature imports.

---

## 3. Task 2: Implementation & Separation of Concerns

### 3.1 Layered Code Organization

The application enforces strict separation across three logical planes:

1. **Presentation Plane (`*Presenter.tsx`, `src/shared/components/`)**:
   - Domain-agnostic primitives (`Card`, `MetricCard`, `StatusBadge`, `Modal`, `AsyncStateView`) establish a unified scientific observatory design system driven by CSS custom properties (`--bg-canvas`, `--bg-surface`, `--accent-primary`).
   - Recharts visualizations in `ForecastingPresenter` (`ComposedChart` for observed + multimodal forecast + 95% confidence band + unimodal baseline; horizontal `BarChart` for cross-modal attention weights) and `DashboardPresenter` (RMSE ablation benchmark chart) operate strictly on props passed from their respective containers.
2. **Application Logic & State Plane (`*Container.tsx`, `*Slice.ts`, `src/shared/hooks/`)**:
   - Reusable custom hooks encapsulate orthogonal behaviors:
     - `useDebounce<T>(value, delayMs)` prevents excessive filtering recalculations during experiment search.
     - `useLocalStorage<T>(key, initialValue)` safely persists theme and language preferences across sessions.
     - `useTemperatureUnit(unit)` transforms anomaly strings dynamically between `°C` and `K`.
     - `useAsyncRetry(onRetryAction)` standardizes manual recovery counters.
   - Typed Redux hooks (`useAppDispatch`, `useAppSelector` in `src/app/hooks.ts`) enforce compile-time type safety under TypeScript `strict: true`.
3. **Data Access Plane (`src/services/apiClient.ts`, `src/services/mockData/climateDataset.ts`, `*Api.ts`)**:
   - Each feature exposes an explicit repository object (`authApi`, `dashboardApi`, `experimentsApi`, `forecastingApi`, `notificationsApi`) mapping directly to REST semantics (`GET`, `POST`, `PATCH`, `DELETE`).
   - The dataset engine models five synchronized climate modalities and dynamically synthesizes 2015–2050 trajectories, radiative-forcing slopes per CMIP6 SSP scenario, cross-modal attention weights, and 8-zone spatial warming grids for Central Asia/Kazakhstan, Global Mean, Arctic, and Northern Eurasia.

### 3.2 Production Build & Code Splitting

In `vite.config.ts`, Rollup `manualChunks` isolates heavy third-party libraries (`recharts` and `@reduxjs/toolkit`) from the application core (`83.52 kB` minified / `24.34 kB` gzipped), enabling aggressive browser caching of vendor chunks during iterative feature releases.

---

## 4. Task 3: Asynchronous State Management & Component Communication

### 4.1 Explicit Async State Machine

Every asynchronous feature slice models an explicit four-state lifecycle (`AsyncStatus = 'idle' | 'loading' | 'succeeded' | 'failed'`) managed via `createAsyncThunk` and `extraReducers`:

- **`pending`**: Transitions `status` to `'loading'` and clears stale `error` strings.
- **`fulfilled`**: Transitions `status` to `'succeeded'` and writes normalized payload data into the slice.
- **`rejected`**: Transitions `status` to `'failed'` and captures a diagnostic error message (`HTTP 503 Service Unavailable at GET /api/forecasts...`).

On the UI side, `AsyncStateView` wraps feature views to render accessible animated loading skeletons (`role="status"`), structured error banners (`role="alert"`) with a **Retry Request** button, or the hydrated presenter content.

### 4.2 Interactive Fault-Injection Lab

To allow verifiable demonstration of asynchronous error recovery without modifying source code during evaluation, `ApiConfigContext` exposes two live controls (in both the Topbar and the Settings module):
- **Simulated REST Latency Slider** (`50 ms – 2000 ms`): makes skeleton loaders clearly observable.
- **Simulate API Error Toggle**: injects deterministic `HTTP 503` failures into `simulatedRestRequest()`, allowing instant demonstration of the `failed → Retry → loading → succeeded` transition.

### 4.3 Communication Between Independent Components

The architecture demonstrates three decoupled cross-feature communication patterns:

1. **Event-Driven Side Effects (Experiments → Notifications & Dashboard)**: When a researcher creates a new neural network model, updates its lifecycle status (e.g., `queued → deployed`), or deletes an entry in `features/experiments`, `crossFeatureListener.ts` intercepts the fulfilled action, dispatches `pushNotification` to `features/notifications` (updating the sidebar unread badge immediately), and dispatches `syncExperimentsCount` to `features/dashboard`.
2. **Parameterized Cross-Module Handoff (Experiments → Forecasting)**: Clicking **Forecast** on any model row in `ExperimentsPresenter` triggers `handleInspectForecast` in `ExperimentsContainer`, which dispatches `setForecastModel`, `setForecastRegion`, `setForecastScenario`, and `setActiveTab('forecasting')`, loading that exact model's multi-decadal projection automatically.
3. **Reactive Cross-Cutting Preferences (Settings → All Views)**: Toggling temperature scale (`°C / K`), language (`EN / RU`), or color theme (`Dark / Light`) propagates instantaneously across KPI tiles, axis labels, attention charts, and spatial anomaly cells.

### 4.4 Automated Verification

An automated Vitest + React Testing Library test suite (`src/test/architecture.test.tsx`) validates:
- Predictable `loading → succeeded` and simulated `HTTP 503 → failed` transitions in `forecastingSlice`.
- Decoupled cross-feature event propagation through `crossFeatureListener` (`experiments` mutations synchronizing `dashboard` KPI count and appending alerts to `notifications`).
- End-to-end UI rendering, cross-module navigation, and live fault-injection error UI recovery.

All 3 test suites pass (`100% pass rate`) alongside zero TypeScript errors (`tsc --noEmit`) and a clean production build (`tsc -b && vite build`).

---

## 5. Task 4: Architectural Evaluation & Comparative Analysis

### 5.1 Scalability & Maintainability Issues and Mitigations

While the implemented architecture cleanly supports medium-to-large research analytics teams, scaling **ClimaNet Analytics** to full production climate infrastructure introduces five concrete engineering challenges:

1. **High-Volume Spatiotemporal Raster Rendering**: Recharts (SVG-based) excels for 2D time-series and attention bars, but rendering 0.25° global NetCDF grids (>1,000,000 pixels) in DOM SVG causes frame drops. *Mitigation:* Introduce a WebGL/Deck.gl or Canvas-based geospatial map submodule behind the existing `ForecastingPresenter` boundary and lazy-load it via `React.lazy()`.
2. **Server-State Caching & Deduplication Overhead**: Hand-written `createAsyncThunk` slices require manual cache invalidation as endpoints multiply (e.g., dozens of CMIP6 model runs). *Mitigation:* Migrate read-heavy endpoints (`dashboardApi`, `forecastingApi`) to **RTK Query** for automatic cache tagging, request deduplication, and stale-while-revalidate behavior while keeping Redux Toolkit as the single store.
3. **Real-Time Training Telemetry & Streaming Ingestion**: Live neural training epochs and satellite swath ingestion cannot rely solely on request-response polling. *Mitigation:* Extend `src/services/` with a WebSocket/SSE stream adapter feeding throttled batch updates into `experimentsSlice` and `notificationsSlice`.
4. **Central Listener Bus Growth**: Placing all cross-feature listeners in a single file can become a bottleneck if the platform grows beyond 15–20 modules. *Mitigation:* Split listeners per domain (`experimentsListeners.ts`, `ingestionListeners.ts`) and register them dynamically via `listenerMiddleware.startListening`.
5. **Independent Deployment Across Research Teams**: If separate labs own Satellite Preprocessing, Model Training, and Policy Forecasting dashboards, a single SPA bundle can slow CI/CD. *Mitigation:* Because features already maintain strict folder isolation and unidirectional dependencies, vertical modules can be extracted into Module Federation micro-frontends with minimal refactoring.

### 5.2 Comparative Analysis of Alternative Architectures

| Criterion | Selected: React Feature-Based + RTK + Container/Presenter | Alternative A: Layer-Based (Type-Based) React (`components/`, `reducers/`, `api/`) | Alternative B: Feature-Sliced Design (FSD) | Alternative C: Angular Standalone + Hierarchical DI + NgRx/Signals |
|---|---|---|---|---|
| **Modularity & Feature Isolation** | **High** — each domain owns its UI, slice, types, and API in one folder. | **Low** — modifying one feature requires touching 4–5 distant top-level directories. | **Very High** — enforces strict `app/pages/widgets/features/entities/shared` layers. | **High** — standalone components + lazy feature routes + scoped DI providers. |
| **Learning Curve & Onboarding** | **Low–Moderate** — intuitive for React/TS teams; explicit Container/Presenter contracts. | **Very Low** initially, degrades rapidly as codebase exceeds ~30 files. | **High** — strict taxonomy and public-API barrel discipline add ceremony. | **Moderate–High** — requires mastering RxJS Observables, decorators, and DI hierarchies. |
| **State & Dependency Management** | Hybrid RTK (domain/async) + Context API (theme/i18n/config) + Listener bus. | Typically ad-hoc Context or monolithic global Redux reducers with tight coupling. | Entity-scoped stores with explicit cross-slice imports forbidden by linters. | Built-in Hierarchical Dependency Injection (`providedIn`) + Signals/NgRx Effects. |
| **Testability** | **Excellent** — pure Presenters, isolated `*Api.ts`, factory store (`createAppStore`). | **Moderate** — shared global state and mixed smart/dumb components increase mock overhead. | **Excellent** — every slice exposes a minimal public contract. | **Excellent** — native TestBed DI token overrides for services. |
| **Fit for Climate AI Research SPA** | **Optimal balance** of velocity, scientific visualization ecosystem (Recharts/D3/Deck.gl), and strict maintainability. | Unsuitable beyond small prototypes due to high cross-file coupling. | Strong for enterprise 20+ engineer teams; over-engineered for a 6-module research platform. | Strong for enterprise CRUD apps; heavier boilerplate for rapid ML visualization prototyping. |

### 5.3 Justification of Technology & Design Decisions

- **React 18 + TypeScript Strict Mode**: Offers the richest ecosystem for scientific data visualization (Recharts, D3, Deck.gl, Plotly) while strict static typing guarantees consistency across complex multimodal schemas (`ClimateModality`, `ClimateRegion`, `ClimateScenario`, `ForecastResponse`).
- **Redux Toolkit + Listener Middleware**: Provides deterministic time-travel debugging, structured async lifecycle handling (`createAsyncThunk`), and zero-coupling inter-module communication (`crossFeatureListener`) without requiring external message brokers.
- **Hybrid Context API**: Keeps UI-only preferences (`ThemeContext`, `I18nContext`) and demonstration runtime knobs (`ApiConfigContext`) lightweight while reserving Redux for domain entities and async workflows.
- **Container / Presenter Split**: Directly mirrors the separation between ML experiment orchestration (data fetching, filtering, state dispatch) and visual scientific rendering (trajectories, attention attribution, anomaly heatmaps), enabling independent unit testing and future visualization engine swaps.

---

## 6. Conclusion

**ClimaNet Analytics** successfully demonstrates how modern SPA architectural patterns—Feature-Based vertical slicing, Container/Presenter separation, Redux Toolkit asynchronous state management, Context API providers, and listener-driven cross-feature communication—can be engineered into a cohesive, testable, and extensible frontend platform for multimodal neural network climate change forecasting. The resulting codebase is directly reusable as the interactive research interface for the Master's dissertation, ready for seamless integration with a Python/PyTorch multimodal inference backend.
