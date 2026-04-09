// User roles
export const USER_ROLES = {
  DOCTOR: 'doctor',
  THERAPIST: 'therapist',
  PARENT: 'parent',
}

// Activity status
export const ACTIVITY_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  REFUSED: 'refused',
  SKIPPED: 'skipped',
}

// Therapy types
export const THERAPY_TYPES = {
  SPEECH: 'speech',
  BEHAVIORAL: 'behavioral',
  OCCUPATIONAL: 'occupational',
  PHYSICAL: 'physical',
  SOCIAL: 'social',
}

// Feedback types
export const FEEDBACK_TYPES = {
  POSITIVE: 'positive',
  NEUTRAL: 'neutral',
  NEGATIVE: 'negative',
  REFUSED: 'refused',
}

// Assessment frequency
export const ASSESSMENT_FREQUENCY = {
  BASELINE: 'baseline',
  THREE_MONTHS: '3_months',
  SIX_MONTHS: '6_months',
  ANNUAL: 'annual',
}

// Notification types
export const NOTIFICATION_TYPES = {
  MESSAGE: 'message',
  PLAN_UPDATE: 'plan_update',
  FEEDBACK_ALERT: 'feedback_alert',
  SESSION_REMINDER: 'session_reminder',
  REPORT_READY: 'report_ready',
}

// Chart types
export const CHART_TYPES = {
  LINE: 'line',
  BAR: 'bar',
  PIE: 'pie',
  AREA: 'area',
  RADAR: 'radar',
}

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  FULL: 'MMMM dd, yyyy',
  SHORT: 'MM/dd/yyyy',
  TIME: 'hh:mm a',
  DATETIME: 'MMM dd, yyyy hh:mm a',
}

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
  USERS: {
    PROFILE: '/users/profile',
    UPDATE: '/users/update',
    LIST: '/users',
  },
  PLANS: {
    LIST: '/plans',
    CREATE: '/plans/create',
    UPDATE: '/plans/update',
    DELETE: '/plans/delete',
    BY_CHILD: '/plans/child',
  },
  FEEDBACK: {
    LIST: '/feedback',
    CREATE: '/feedback/create',
    UPDATE: '/feedback/update',
    BY_DATE: '/feedback/date',
  },
  SESSIONS: {
    LIST: '/sessions',
    CREATE: '/sessions/create',
    NOTES: '/sessions/notes',
  },
  STATISTICS: {
    OVERVIEW: '/statistics/overview',
    ACTIVITIES: '/statistics/activities',
    BEHAVIOR: '/statistics/behavior',
    ENGAGEMENT: '/statistics/engagement',
  },
  MESSAGES: {
    LIST: '/messages',
    SEND: '/messages/send',
    THREAD: '/messages/thread',
  },
  RESOURCES: {
    LIST: '/resources',
    CATEGORIES: '/resources/categories',
  },
}

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auticare_auth_token',
  USER_DATA: 'auticare_user_data',
  THEME: 'auticare_theme',
  LANGUAGE: 'auticare_language',
  SCREENING_RESULT: 'auticare_screening_result',
}

// Validation rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  USERNAME_MIN_LENGTH: 3,
  MAX_TEXT_LENGTH: 500,
  MAX_NOTE_LENGTH: 2000,
}
