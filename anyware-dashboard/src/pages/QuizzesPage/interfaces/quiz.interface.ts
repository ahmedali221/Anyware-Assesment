export interface Quiz {
  _id?: string;
  id?: string;
  title: string;
  description?: string;
  course: {
    _id: string;
    title: string;
  } | string | null;
  topics: Array<{
    _id: string;
    title: string;
  } | string> | null;
  dueDate: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateQuizData {
  title: string;
  description?: string;
  course: string;
  topics: string[];
  dueDate: string;
}

export interface UpdateQuizData {
  title?: string;
  description?: string;
  course?: string;
  topics?: string[];
  dueDate?: string;
}

export interface QuizFormData {
  title: string;
  description: string;
  course: string;
  topics: string[];
  dueDate: string;
}

export interface QuizResponse {
  status: string;
  message?: string;
  data: {
    quiz?: Quiz;
    quizzes?: Quiz[];
  };
}

export interface Course {
  _id: string;
  title: string;
  assignedUser?: {
    _id: string;
    name: string;
    email: string;
  };
  topics?: Array<{
    _id: string;
    title: string;
  }>;
  createdAt?: string;
  updatedAt?: string;
}

export interface Topic {
  _id: string;
  title: string;
  course?: {
    _id: string;
    title: string;
  } | string;
  createdAt?: string;
  updatedAt?: string;
}

