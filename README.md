# React Native Task Manager

A Task Manager application built with React Native (Expo). This project demonstrates modern mobile development best practices, including custom hooks, separating concerns, and centralized theming.

## Features

- **Task Management**: Create, view, and delete tasks.
- **Smart Sorting**: Active tasks appear at the top; completed tasks automatically move to the bottom.
- **Progress Tracking**: Visual counter showing "X/Y Done" to track productivity.
    - **Premium UX**: 
    - Smooth interactions with touchable feedback.
    - Dimmed visual state for completed tasks.
    - "Add" button disabled when input is empty.
    - **Duplicate Detection**: Prevents adding identical tasks to keep your list clean.
    - **Smart Notifications**: Animated toast messages for system feedback.
- **Platform Optimized**: Fully responsive on iOS, Android, and Web.

## Tech Stack & Best Practices

- **React Native (Expo)**: For rapid, cross-platform development.
- **React Hooks**: 
    - `useState` for local state.
    - `useCallback` & `useMemo` for performance optimization.
    - Custom `useTaskManager` hook for business logic separation.
- **Styling**: 
    - `StyleSheet` for performance.
    - Centralized `theme.js` for design tokens (colors, spacing, shadows).
- **Libraries**:
    - `react-native-safe-area-context`: Currently recommended for safe area management instead of `SafeAreaView` that's become deprecated.
    - `@expo/vector-icons`: For high-quality, vector-based iconography.

## Project Structure

```
TaskManager/
├── src/
│   ├── components/
│   │   ├── TaskInput.js    # Input component with validation
│   │   └── TaskItem.js     # Memoized list item with accessibility props
│   │   └── Toast.js        # Toast component for system feedback on adding duplicate tasks
│   ├── hooks/
│   │   └── useTaskManager.js # Encapsulated business logic
│   └── styles/
│       └── theme.js        # Design system tokens
├── App.js                  # Main entry point (View-Controller)
├── app.json                # Expo configuration
└── README.md               # Documentation
```

## Setup & Running

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Start the Application**:
    ```bash
    npx expo start
    ```
    - Press `w` for Web.
    - Press `i` for iOS Simulator (requires Xcode/Mac).
    - Press `a` for Android Emulator (requires Android Studio).
    - Scan QR code for physical device (Expo Go).

## Notes

- **State Management**: Uses local component state as requested. Data does not persist across app restarts.
- **Performance**: List items are wrapped in `React.memo` and handlers are memoized to minimize re-renders.
