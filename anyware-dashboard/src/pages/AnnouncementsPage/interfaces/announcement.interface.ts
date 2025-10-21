export interface Announcement {
  _id?: string;
  id?: string;
  title: string;
  content: string;
  publisher: {
    _id: string;
    name: string;
    email: string;
  } | string;
  targetAudience: 'all' | 'teachers' | 'students';
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateAnnouncementData {
  title: string;
  content: string;
  targetAudience: 'all' | 'teachers' | 'students';
  publisher: string;
}

export interface UpdateAnnouncementData {
  title?: string;
  content?: string;
  targetAudience?: 'all' | 'teachers' | 'students';
}

export interface AnnouncementFormData {
  title: string;
  content: string;
  targetAudience: 'all' | 'teachers' | 'students';
}

export interface AnnouncementResponse {
  status: string;
  message?: string;
  data: {
    announcement?: Announcement;
    announcements?: Announcement[];
  };
}


