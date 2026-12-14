# ClimaNet Analytics — Modular Frontend Architecture for Multimodal Neural Climate Forecasting

> **Assignment 1:** Design and Implementation of a Modular Frontend Application Architecture (LO1 · 20 Points)  
> **Master's Dissertation Topic:** *Neural Network Models for Climate Change Forecasting Based on Multimodal Data* (*Нейросетевые модели прогнозирования изменения климата на основе мультимодальных данных*)

**ClimaNet Analytics** is a modular React + TypeScript Single-Page Application (SPA) designed as the research analytics frontend for multimodal deep-learning climate forecasting. It demonstrates **Feature-Based vertical slicing**, the **Container/Presenter pattern**, **hybrid global state management (Redux Toolkit + React Context API)**, **decoupled cross-feature communication (`createListenerMiddleware`)**, and **asynchronous REST state management with live fault injection**.

---

## System Architecture Diagram

![ClimaNet Analytics Modular System Architecture](./docs/architecture-diagram.svg)

High-DPI print version: [`docs/architecture-diagram.png`](./docs/architecture-diagram.png)

---

## Functional Modules (`src/features/`)

| Module | Pattern | Capabilities |
|---|---|---|
| **`auth/`** | Container / Presenter + Slice + API | Researcher login/logout, role assignment (`Lead ML Researcher`, `Climate Data Scientist`, `Atmospheric Physicist`), dissertation profile editing. |
| **`dashboard/`** | Container / Presenter + Slice + API | Central Asia vs. Global warming anomaly KPIs, multimodal vs. unimodal RMSE ablation bar chart, and 5-modality data ingestion SLA monitor (MODIS/Sentinel-3, ERA5, Kazhydromet/WMO Stations, TROPOMI GHG, NOAA OISST). |
| **`experiments/`** | Container / Presenter + Modal + Slice + API | Full CRUD registry for neural architectures (`ClimaFusion-Transformer v3`, `HydroConvLSTM-GNN`, `SatERA5-PINN v2`, `Unimodal ERA5-BiLSTM`), debounced search, status filtering, lifecycle transitions, and one-click navigation into Forecasting. |
| **`forecasting/`** | Container / Presenter + Slice + API | Interactive 2015–2050 surface temperature projections across IPCC CMIP6 pathways (`SSP1-2.6`, `SSP2-4.5`, `SSP5-8.5`) and four regions, 95% confidence envelope, unimodal baseline overlay, cross-modal attention attribution chart, and 8-zone spatial warming heatmap. |
| **`notifications/`** | Container / Presenter + Slice + API | Categorized anomaly and model lifecycle alerts (`critical`, `warning`, `success`, `info`) populated automatically via `crossFeatureListener.ts`. |
| **`settings/`** | Container / Presenter + Slice + Context | Theme switcher (Dark/Light), bilingual UI (`EN / RU`), scientific temperature unit switcher (`°C / K`), and an interactive **Async Fault-Injection Lab** (latency slider + HTTP 503 toggle). |

---

## Key Architectural Highlights

1. **Feature-Based Vertical Slicing**: Each domain encapsulates its `*Types.ts`, `*Api.ts`, `*Slice.ts`, `*Container.tsx`, and `*Presenter.tsx` inside `src/features/<feature>/`.
2. **Strict Container / Presenter Separation**: Presenters are pure, stateless UI components driven strictly by typed props; Containers handle Redux state, async thunks, and reusable custom hooks (`useDebounce`, `useLocalStorage`, `useAsyncRetry`, `useTemperatureUnit`).
3. **Predictable Asynchronous State Lifecycle**: Every async slice explicitly tracks `idle | loading | succeeded | failed` states rendered uniformly by `AsyncStateView` (animated skeleton loader + structured error alert with Retry).
4. **Decoupled Cross-Feature Communication**: `src/app/middleware/crossFeatureListener.ts` listens to fulfilled actions from `experiments` and `auth` to dispatch alerts into `notifications` and synchronize model counts in `dashboard` with zero circular imports between feature slices.
5. **Production Code Splitting**: `vite.config.ts` separates vendor chunks (`redux`, `charts`) from the lean application bundle (`~24 kB` gzipped).

---

## Installation & Execution Instructions

### Prerequisites
- **Node.js** `>= 18.x` (tested on Node `v26.15.0`)
- **npm** `>= 9.x`

### 1. Install Dependencies
```bash
cd climanet-analytics
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open the local URL displayed in the terminal (default: `http://localhost:5173`).

### 3. Run Automated Tests (Vitest + React Testing Library)
```bash
npm test
```

### 4. Type-Check & Build for Production
```bash
npm run lint
npm run build
npm run preview
```

---

## Assignment Deliverables Index

- **Source Code**: [`src/`](./src/)
- **System Architecture Diagram**: [`docs/architecture-diagram.svg`](./docs/architecture-diagram.svg) & [`docs/architecture-diagram.png`](./docs/architecture-diagram.png)
- **Project Structure Specification**: [`docs/PROJECT_STRUCTURE.md`](./docs/PROJECT_STRUCTURE.md)
- **Technical Report (5–7 pages)**: [`docs/Technical_Report_Assignment_1.docx`](./docs/Technical_Report_Assignment_1.docx) & [`docs/Technical_Report.md`](./docs/Technical_Report.md)
- **5–7 Minute Oral Defense Script**: [`docs/Defense_Script_5_7_min.md`](./docs/Defense_Script_5_7_min.md)
