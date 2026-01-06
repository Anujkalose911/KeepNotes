1. React Native Fundamentals

Learned how React Native differs from React (native components instead of DOM).

Understood how functional components, hooks (useState, useEffect, useRef) manage UI state and lifecycle.

Learned the importance of SafeAreaView for device compatibility.

2. Navigation & Screen Architecture

Implemented stack navigation using React Navigation.

Passed data between screens using route parameters.

Handled create vs edit flows using conditional screen logic.

3. State Management & Data Flow

Centralized notes state in the root component (App.tsx).

Passed state setters (setNotes) down to screens for controlled updates.

Avoided global state libraries by designing clear parent-child data flow.

4. Offline Storage

Used AsyncStorage to persist notes locally.

Implemented CRUD operations (add, update, delete).

Handled backward compatibility for older stored notes.

5. Performance Optimization

Identified unnecessary re-renders using console logs.

Applied React.memo and useCallback to stabilize renders.

Measured execution time using a custom performance utility.

6. Error Handling & Debugging

Implemented an Error Boundary to prevent full app crashes.

Used structured logging for events, breadcrumbs, and errors.

Learned how to trace user actions leading to failures.

7. UI & UX Improvements

Implemented masonry layout to avoid wasted space.

Added long-press actions for deletion.

Designed checklist UI with visual state indicators.

Ensured dark-mode consistency.

8. Key Takeaways

Performance and stability are as important as features.

Small architectural decisions greatly affect maintainability.

Logging and measurement simplify debugging and optimization.
