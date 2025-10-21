# Anyware Dashboard

A modern, responsive React dashboard built with TypeScript, Material-UI, and Redux Toolkit for managing educational content including courses, topics, quizzes, and announcements.

## 🚀 Features

- 📊 **Dashboard Overview** - Statistics and analytics dashboard
- 📚 **Course Management** - Create, edit, and manage courses
- 📖 **Topic Management** - Organize course topics hierarchically
- 🧠 **Quiz System** - Create and manage quizzes with questions
- 📢 **Announcements** - Post and manage announcements
- 🌐 **Internationalization** - Multi-language support (English/Arabic)
- 🔐 **Authentication** - Secure user authentication with JWT
- 📱 **Responsive Design** - Mobile-friendly Material-UI interface
- 🎨 **Modern UI** - Clean, professional design with Material-UI components

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Material-UI (MUI)** - UI component library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **i18next** - Internationalization framework
- **React Hook Form** - Form handling
- **Vite** - Build tool and dev server
- **Vitest** - Testing framework

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── DashboardLayout.tsx  # Main layout wrapper
│   ├── Header.tsx          # Top navigation header
│   ├── Sidebar.tsx         # Navigation sidebar
│   ├── Footer.tsx          # Footer component
│   ├── LanguageSwitcher.tsx # Language toggle
│   └── SearchBar.tsx       # Search functionality
├── pages/                   # Page components
│   ├── DashboardPage/       # Dashboard overview
│   ├── HomePage/           # Landing page
│   ├── QuizzesPage/        # Quiz management
│   └── AnnouncementsPage/  # Announcement management
├── hooks/                   # Custom React hooks
│   ├── useCourses.ts       # Course data management
│   ├── useTopics.ts        # Topic data management
│   └── useTranslations.ts   # Translation utilities
├── services/                # API service functions
│   ├── api.ts              # Base API configuration
│   ├── authService.ts      # Authentication services
│   ├── courseService.ts    # Course API calls
│   └── topicService.ts     # Topic API calls
├── store/                   # Redux store
│   ├── index.ts            # Store configuration
│   ├── hooks.ts            # Typed Redux hooks
│   └── slices/             # Redux slices
│       ├── authSlice.ts    # Authentication state
│       ├── coursesSlice.ts # Courses state
│       ├── topicsSlice.ts  # Topics state
│       ├── quizzesSlice.ts # Quizzes state
│       └── announcementsSlice.ts # Announcements state
├── i18n/                    # Internationalization
│   └── index.ts            # i18n configuration
├── context/                 # React context providers
├── hoc/                     # Higher-order components
│   └── requireAuth.tsx     # Authentication HOC
└── __tests__/               # Test files
    ├── components/          # Component tests
    ├── pages/               # Page tests
    ├── hooks/               # Hook tests
    └── services/             # Service tests
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Backend API running (see backend README)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:run` - Run tests once
- `npm run test:coverage` - Run tests with coverage

## 🎨 UI Components

### Core Components
- **DashboardLayout** - Main application layout with header, sidebar, and content area
- **Header** - Top navigation with user menu and language switcher
- **Sidebar** - Navigation menu with collapsible sections
- **Footer** - Application footer with links and information

### Page Components
- **DashboardPage** - Overview dashboard with statistics cards
- **QuizzesPage** - Quiz management with CRUD operations
- **AnnouncementsPage** - Announcement management system
- **HomePage** - Landing page with welcome content

### Form Components
- **QuizForm** - Quiz creation and editing form
- **AnnouncementForm** - Announcement creation form
- **SearchBar** - Global search functionality

## 🌐 Internationalization

The application supports multiple languages:
- **English** (default)
- **Arabic** (RTL support)

Language files are located in:
- `public/locales/en/translation.json`
- `public/locales/ar/translation.json`

### Adding New Languages
1. Create new translation file in `public/locales/{lang}/translation.json`
2. Update `src/i18n/index.ts` to include the new language
3. Add language option to `LanguageSwitcher` component

## 🔐 Authentication

The application uses JWT-based authentication:
- Login/logout functionality
- Protected routes with `requireAuth` HOC
- User profile management
- Role-based access control

### Authentication Flow
1. User logs in with email/password
2. Backend returns JWT token
3. Token stored in Redux store and localStorage
4. Token included in API requests
5. Automatic logout on token expiration

## 📊 State Management

Redux Toolkit is used for state management with the following slices:

- **authSlice** - User authentication state
- **coursesSlice** - Course data and operations
- **topicsSlice** - Topic data and operations
- **quizzesSlice** - Quiz data and operations
- **announcementsSlice** - Announcement data and operations

### State Structure
```typescript
interface RootState {
  auth: {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
  };
  courses: {
    courses: Course[];
    loading: boolean;
    error: string | null;
  };
  // ... other slices
}
```

## 🧪 Testing

The application uses Vitest for testing with React Testing Library:

### Running Tests
```bash
npm run test              # Run tests in watch mode
npm run test:run          # Run tests once
npm run test:ui           # Run tests with UI
npm run test:coverage     # Run tests with coverage
```

### Test Structure
- **Component Tests** - Test individual components
- **Page Tests** - Test page components and routing
- **Hook Tests** - Test custom hooks
- **Service Tests** - Test API service functions

### Test Utilities
- `src/test/setup.ts` - Test setup configuration
- `src/test/utils.tsx` - Custom test utilities and render helpers

## 🏗️ Build and Deployment

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Build Output
The build creates optimized files in the `dist/` directory:
- `index.html` - Main HTML file
- `assets/` - Bundled JavaScript and CSS files
- `locales/` - Translation files

## 🔧 Configuration

### Vite Configuration
The build is configured in `vite.config.ts`:
- React plugin for JSX support
- Test configuration with jsdom environment
- Setup files for testing

### TypeScript Configuration
- `tsconfig.json` - Main TypeScript config
- `tsconfig.app.json` - App-specific config
- `tsconfig.node.json` - Node-specific config

### ESLint Configuration
ESLint is configured in `eslint.config.js` with:
- React hooks rules
- React refresh rules
- TypeScript support

## 🚀 Deployment

### Environment Variables
Create a `.env` file for environment-specific configuration:
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Anyware Dashboard
```

### Production Deployment
1. Build the application: `npm run build`
2. Deploy the `dist/` directory to your web server
3. Configure your web server to serve the SPA
4. Set up environment variables for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Related Projects

- [Backend API](../backend/README.md) - Node.js/Express backend
- [Main Project](../README.md) - Full project documentation
