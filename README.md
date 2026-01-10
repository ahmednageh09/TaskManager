# Task Manager

A React Native task management application built with Expo and TypeScript. This project focuses on clean architecture, performance optimization, and comprehensive testing.

## Key Features

- **Task Management**: Add, toggle, and delete tasks.
- **Auto-Sorting**: Completed tasks are automatically moved to the bottom of the list.
- **Duplicate Prevention**: Normalized text checking to prevent duplicate entries.
- **Theme System**: Centralized design tokens for consistent colors and spacing.
- **Accessibility**: Semantic roles and accessibility labels for better screen reader support.

## Technical Implementation

- **State Management**: Uses React state with a custom `useTaskManager` hook to encapsulate business logic.
- **Performance**: 
  - Memoized components (`React.memo`) and callbacks (`useCallback`) to prevent unnecessary re-renders.
  - Efficient duplicate detection using a `Set` reference for O(1) lookups.
- **Animations**: `Animated` API for smooth task deletions and toast notifications.
- **Testing**: 
  - 100% logic coverage for the core task management hook.
  - UI component testing using React Native Testing Library.
  - custom mocks for external dependencies like `@expo/vector-icons`.

## Project Structure

```text
TaskManager/
├── src/
│   ├── components/
│   │   ├── EmptyState.tsx   # Placeholder for empty lists
│   │   ├── TaskInput.tsx    # Controlled input with validation
│   │   ├── TaskItem.tsx     # Memoized task component with animations
│   │   └── Toast.tsx        # Notification system
│   ├── hooks/
│   │   └── useTaskManager.ts # Core business logic hook
│   └── styles/
│       └── theme.ts        # Design system tokens
├── App.tsx                 # Main entry point
├── app.json                # Expo configuration
├── tsconfig.json           # TypeScript configuration
└── README.md
```

## Third-Party Libraries

- **Expo**: Framework for rapid development and cross-platform compatibility.
- **react-native-safe-area-context**: Used to handle various safe area insets (notches, home indicators) across different devices.
- **@expo/vector-icons**: Provides the iconography used for checkboxes and deletion actions.
- **React Native Testing Library**: Used for component integration testing to ensure UI reliability.
- **Jest**: The test runner used for all unit and integration tests.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the app**:
   ```bash
   npx expo start
   ```

3. **Run tests**:
   ```bash
   npm test
   ```

