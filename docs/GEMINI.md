# Attendify (ICT3230 Frontend)

## Project Overview
Attendify is a modern attendance tracking application built with **React 19**, **Vite**, and **TypeScript**. It provides a dashboard for managing classes, students, and their attendance records. The project uses **Tailwind CSS (v4)** for styling and **React Router DOM** for navigation.

### Key Technologies
- **Frontend Framework:** React 19
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4)
- **UI Components:** Lucide React (icons), Recharts (data visualization), Framer Motion (animations)
- **State Management:** React Context API (`AttendanceContext`)
- **Date Utilities:** `date-fns`

### Architecture
- **Entry Point:** `src/main.tsx`
- **Routing:** Defined in `src/App.tsx` using `react-router-dom`.
- **Context:** `src/context/AttendanceContext.tsx` handles global state for students, classes, and attendance records.
- **Components:** Reusable UI components are located in `src/components`.
- **Pages:** Feature-specific pages are in `src/pages`.
- **Types:** Core data interfaces are defined in `src/types/index.ts`.

## Building and Running

### Development
To start the development server:
```bash
npm run dev
```
The server will be available at `http://localhost:3000`.

### Build
To create a production build:
```bash
npm run build
```
The output will be in the `dist` directory.

### Other Commands
- **Linting:** `npm run lint` (runs TypeScript type checking)
- **Preview Build:** `npm run preview`
- **Clean:** `npm run clean` (removes the `dist` folder)

## Development Conventions

### Coding Style
- Follow functional component patterns with React Hooks.
- Use TypeScript for all components and utilities to ensure type safety.
- Utilize Tailwind CSS utility classes for styling.
- Keep components small and focused on a single responsibility.

### State Management
- Use `AttendanceContext` for global application state.
- Use local `useState` for component-specific UI state.

### File Structure
- `src/components`: UI components (e.g., Layout, specific UI elements).
- `src/context`: React Context providers.
- `src/pages`: Main view components associated with routes.
- `src/types`: TypeScript interface and type definitions.
- `src/lib`: Utility functions and helper modules.

### UI/UX
- Use `lucide-react` for consistent iconography.
- Use `motion` (Framer Motion) for smooth transitions and interactive elements.
- Ensure the application is responsive and accessible.
