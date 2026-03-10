# Gemini CLI Project Rules

This project is a mobile-first web application built with Vue 3.5+, Vant 4, Tailwind CSS 4, and ECharts 6.

## Tech Stack & Architecture

- **Framework**: Vue 3.5+ (Composition API with `<script setup lang="ts">`).
- **UI Library**: Vant 4.
- **Styling**: Tailwind CSS 4 (using `@tailwindcss/vite` plugin).
- **Charts**: ECharts 6.
- **Routing**: `unplugin-vue-router` (File-based routing in `src/pages/`).
- **Auto-Imports**: 
    - Vue APIs (`ref`, `computed`, etc.) are auto-imported via `unplugin-auto-import`.
    - Vant components (`<van-button>`, etc.) are auto-imported via `unplugin-vue-components`.
    - Vant functional calls (`showToast`, `showDialog`, etc.) are auto-imported.

## Coding Standards

### 1. Vue & TypeScript
- Always use `<script setup lang="ts">`.
- Use `shallowRef` for ECharts instances to avoid performance issues with proxies.
- Leverage auto-imports: Do not manually import `ref`, `onMounted`, or Vant components unless explicitly required for type definitions.

### 2. Styling (Tailwind CSS 4)
- **Metadata First**: Convert Figma AutoLayout metadata directly to Tailwind classes.
- **Vant Priority**: Always use Vant components (`van-cell`, `van-row`, etc.) before writing custom HTML/Tailwind.
- **Spacing**: Follow the 4px scale (e.g., `p-4` for 16px).
- **Customization**: Use `!important` utility (e.g., `bg-white!`) only when necessary to override Vant's internal styles to match design.

### 3. Routing
- New pages should be created in `src/pages/`. The routing is automatically handled by `unplugin-vue-router`.

### 4. ECharts Integration
- Initialize charts within `nextTick` or `setTimeout` inside `onMounted` to ensure the DOM is ready.
- Handle resizing using `window.addEventListener('resize', ...)` and dispose of instances in `onUnmounted`.

## Verification Workflow
- **Type Checking**: Run `npx vue-tsc --noEmit` before concluding a task.
- **Linting**: Run `npm run lint` (`eslint . --fix`) to ensure style consistency.
- **Figma Alignment**: Compare generated UI against `get_design_context` metadata and screenshots.
