# Indian Driving Rules Quiz - MVP Development Plan

## Project Overview
A comprehensive quiz application for learning Indian driving rules with 15 levels across 3 categories, progress tracking, and hints system.

## Core Features
1. **Quiz Categories (15 levels total)**
   - Rules & Regulations (5 levels) - word-based and fill-in-the-blank questions
   - Traffic Symbols (5 levels) - symbol identification questions
   - Emergency Situations (5 levels) - scenario-based questions

2. **Progress System**
   - Points allocation for each level
   - Local storage for 10-12 users
   - Continue from where user left off
   - Ability to clear user data

3. **Hint System**
   - Optional hints for difficult questions
   - Point penalty for using hints

## Files to Create (8 files max)

### 1. src/pages/Index.tsx
- Main landing page with user selection/creation
- Display available users (max 10-12)
- Option to start quiz or continue progress
- Delete user data functionality

### 2. src/pages/QuizPage.tsx
- Main quiz interface
- Display current question based on category and level
- Answer input/selection
- Hint button with penalty warning
- Progress indicator
- Navigation between questions

### 3. src/pages/ResultsPage.tsx
- Display quiz results after completing a level
- Show points earned
- Option to continue to next level or return to home

### 4. src/data/quizData.ts
- All quiz questions organized by category and level
- Question structure: { id, category, level, question, options, correctAnswer, hint, points }
- Sample questions for Indian driving rules, symbols, and emergency situations

### 5. src/lib/storage.ts
- LocalStorage management functions
- User data structure: { username, currentCategory, currentLevel, totalPoints, completedLevels, questionProgress }
- CRUD operations for user data
- Limit to 10-12 users

### 6. src/components/UserCard.tsx
- Display user information card
- Show progress and points
- Delete button

### 7. src/components/QuestionCard.tsx
- Reusable component for displaying questions
- Handle different question types (multiple choice, fill-in-blank)
- Show images for symbol questions

### 8. src/components/ProgressBar.tsx
- Visual progress indicator
- Show current level and category
- Display points

## Implementation Notes
- Use React Router for navigation between pages
- Use shadcn/ui components (Card, Button, Progress, Dialog, Input, Radio Group)
- Store all data in localStorage (no backend needed for MVP)
- Implement simple state management with React hooks
- Add responsive design for mobile devices
- Include Indian traffic symbols as inline SVG or use public CDN images

## Data Structure
```typescript
interface User {
  id: string;
  username: string;
  currentCategory: 'rules' | 'symbols' | 'emergency';
  currentLevel: number; // 1-5
  totalPoints: number;
  completedLevels: string[]; // e.g., ['rules-1', 'rules-2']
  lastAccessed: string;
}

interface Question {
  id: string;
  category: 'rules' | 'symbols' | 'emergency';
  level: number;
  type: 'multiple-choice' | 'fill-blank';
  question: string;
  options?: string[];
  correctAnswer: string;
  hint: string;
  hintPenalty: number;
  points: number;
  imageUrl?: string; // for symbol questions
}
```

## Development Order
1. Create data structure and storage utilities (storage.ts, quizData.ts)
2. Create reusable components (UserCard, QuestionCard, ProgressBar)
3. Build main pages (Index.tsx, QuizPage.tsx, ResultsPage.tsx)
4. Update routing in App.tsx
5. Test and refine