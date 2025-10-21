# Quizzes Module

A comprehensive quiz management module with full CRUD operations built with React, TypeScript, Material-UI, and React Hook Form.

## Features

- ✅ **Create** new quizzes with course and topic selection
- ✅ **Read** and display all quizzes
- ✅ **Update** existing quizzes
- ✅ **Delete** quizzes with confirmation
- ✅ Responsive grid layout
- ✅ Real-time updates with optimistic UI
- ✅ Loading states and error handling
- ✅ Toast notifications for user feedback
- ✅ Form validation with React Hook Form
- ✅ Reusable components
- ✅ Type-safe with TypeScript interfaces
- ✅ Overdue quiz detection

## Project Structure

```
QuizzesPage/
├── components/
│   ├── QuizCard.tsx                  # Card component for displaying quizzes
│   ├── QuizForm.tsx                  # Form component with validation
│   ├── QuizModal.tsx                 # Modal for create/edit operations
│   ├── DeleteConfirmDialog.tsx       # Confirmation dialog for delete
│   └── index.ts                      # Component exports
├── hooks/
│   ├── useQuizzes.ts                 # Custom hook for state management
│   └── index.ts                      # Hook exports
├── interfaces/
│   ├── quiz.interface.ts             # TypeScript interfaces
│   └── index.ts                      # Interface exports
├── services/
│   ├── quizService.ts                # API service with axios
│   └── index.ts                      # Service exports
├── QuizzesPage.tsx                   # Main page component
└── README.md                          # This file
```

## Components

### QuizzesPage
Main container component that orchestrates all CRUD operations.

**Features:**
- Fetches and displays quizzes in a grid
- Handles create, edit, and delete operations
- Manages loading and error states
- Shows toast notifications
- Empty state with call-to-action

### QuizCard
Displays individual quiz information.

**Props:**
- `quiz`: Quiz object
- `onMenuClick`: Handler for menu actions

**Displays:**
- Quiz title and description
- Course name
- Topic count
- Due date (with overdue indicator)

### QuizForm
Form component with validation using React Hook Form.

**Props:**
- `defaultValues`: Initial form values
- `onSubmit`: Form submission handler
- `onCancel`: Cancel handler
- `isLoading`: Loading state
- `isEditMode`: Whether in edit mode
- `courses`: Available courses array
- `topics`: Available topics array

**Validation:**
- Title: Required, 3-100 characters
- Description: Optional, max 500 characters
- Course: Required, select from dropdown
- Topics: Required, multi-select
- Due Date: Required

### QuizModal
Modal wrapper for create/edit forms.

**Props:**
- `open`: Modal visibility
- `onClose`: Close handler
- `onSubmit`: Form submission handler
- `defaultValues`: Initial form values
- `isLoading`: Loading state
- `isEditMode`: Whether in edit mode
- `courses`: Available courses
- `topics`: Available topics

### DeleteConfirmDialog
Confirmation dialog for delete operations.

**Props:**
- `open`: Dialog visibility
- `onClose`: Close handler
- `onConfirm`: Confirm handler
- `isLoading`: Loading state
- `title`: Custom title
- `message`: Custom message

## Hooks

### useQuizzes
Custom hook for managing quiz state and operations.

**Returns:**
```typescript
{
  quizzes: Quiz[];
  loading: boolean;
  error: string | null;
  fetchQuizzes: () => Promise<void>;
  createQuiz: (data: CreateQuizData) => Promise<Quiz | null>;
  updateQuiz: (id: string, data: UpdateQuizData) => Promise<Quiz | null>;
  deleteQuiz: (id: string) => Promise<boolean>;
  getQuizById: (id: string) => Promise<Quiz | null>;
}
```

## Services

### quizService
Service class for API communication using axios.

**Methods:**
- `getQuizzes()`: Fetch all quizzes
- `getQuizById(id)`: Fetch single quiz
- `createQuiz(data)`: Create new quiz
- `updateQuiz(id, data)`: Update quiz
- `deleteQuiz(id)`: Delete quiz

## Interfaces

### Quiz
```typescript
interface Quiz {
  _id?: string;
  id?: string;
  title: string;
  description?: string;
  course: {
    _id: string;
    title: string;
  } | string;
  topics: Array<{
    _id: string;
    title: string;
  } | string>;
  dueDate: string;
  createdAt?: string;
  updatedAt?: string;
}
```

### CreateQuizData
```typescript
interface CreateQuizData {
  title: string;
  description?: string;
  course: string;
  topics: string[];
  dueDate: string;
}
```

### UpdateQuizData
```typescript
interface UpdateQuizData {
  title?: string;
  description?: string;
  course?: string;
  topics?: string[];
  dueDate?: string;
}
```

## API Integration

The module uses an axios instance configured at `src/services/api.ts` with:
- Base URL configuration
- Request/Response interceptors
- Authentication token handling
- Error handling

### Backend API Endpoints
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/:id` - Get single quiz
- `POST /api/quizzes` - Create quiz
- `PUT /api/quizzes/:id` - Update quiz
- `DELETE /api/quizzes/:id` - Delete quiz

### Backend Response Format
```json
{
  "status": "success",
  "message": "Operation message",
  "data": {
    "quiz": { /* quiz object */ }
  }
}
```

## Backend Schema

```javascript
{
  title: String (required, max 100 chars),
  description: String (optional, max 500 chars),
  course: ObjectId (ref: 'Course', required),
  topics: [ObjectId] (ref: 'Topic', required),
  dueDate: Date (required),
  timestamps: true
}
```

## Usage Example

```typescript
import QuizzesPage from './pages/QuizzesPage/QuizzesPage';

function App() {
  return <QuizzesPage />;
}
```

## Dependencies

- `react` - UI library
- `react-hook-form` - Form management
- `@mui/material` - UI components
- `@mui/icons-material` - Icons
- `axios` - HTTP client
- `typescript` - Type safety

## Features Implementation

### Form Validation
- Uses React Hook Form for efficient form handling
- Real-time validation feedback
- Custom validation rules
- Multi-select for topics

### Error Handling
- Try-catch blocks for all async operations
- User-friendly error messages
- Toast notifications for feedback

### Loading States
- Skeleton loaders
- Disabled buttons during operations
- Loading spinners

### Responsive Design
- Grid layout adapts to screen size
- Mobile-friendly cards
- Touch-friendly UI elements

### Special Features
- **Overdue Detection**: Automatically highlights quizzes past their due date
- **Course & Topic Selection**: Multi-select dropdown for topics
- **Date Picker**: Native HTML5 date input
- **Optimistic UI**: Immediate feedback on actions

## Notes

- Mock courses and topics are currently used in `QuizzesPage.tsx`
- Replace `mockCourses` and `mockTopics` with actual API calls when course/topic endpoints are available
- The module is fully integrated with the backend quiz API

## Future Enhancements

- [ ] Integrate with Course API when available
- [ ] Integrate with Topic API when available
- [ ] Add quiz attempt functionality
- [ ] Add question management
- [ ] Add filtering and search
- [ ] Add sorting options
- [ ] Add pagination
- [ ] Add quiz statistics
- [ ] Add grade distribution charts
- [ ] Export quiz results

## License

MIT

