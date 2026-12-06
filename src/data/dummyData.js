// Dummy data for the static screens.
// TODO (Supabase): replace these arrays with data fetched from the Supabase tables.

// Set to true to preview the empty-state screens (no tasks at all).
const EMPTY_DEMO = false;

const allTasks = [
  { id: 1, title: 'Operating Systems assignment', subject: 'Operating Systems', type: 'Assignment', deadline: '7 Nov', priority: 'High', minutes: 90, status: 'overdue' },
  { id: 2, title: 'Database quiz', subject: 'Databases', type: 'Quiz', deadline: '11 Nov', priority: 'High', minutes: 60, status: 'pending' },
  { id: 3, title: 'Algorithms assignment', subject: 'Algorithms', type: 'Assignment', deadline: '13 Nov', priority: 'Medium', minutes: 120, status: 'pending' },
  { id: 4, title: 'Networks midterm', subject: 'Networks', type: 'Exam', deadline: '16 Nov', priority: 'High', minutes: 180, status: 'pending' },
  { id: 5, title: 'Statistics worksheet', subject: 'Statistics', type: 'Assignment', deadline: '18 Nov', priority: 'Low', minutes: 45, status: 'pending' },
  { id: 6, title: 'Software Engineering report', subject: 'Software Engineering', type: 'Assignment', deadline: '20 Nov', priority: 'Medium', minutes: 90, status: 'pending' },
  { id: 7, title: 'Technical Writing report', subject: 'Technical Writing', type: 'Assignment', deadline: '2 Nov', priority: 'Medium', minutes: 60, status: 'completed' },
  { id: 8, title: 'Discrete Math quiz', subject: 'Discrete Math', type: 'Quiz', deadline: '4 Nov', priority: 'High', minutes: 45, status: 'completed' },
  { id: 9, title: 'Programming Lab 3', subject: 'Programming', type: 'Assignment', deadline: '30 Oct', priority: 'Low', minutes: 60, status: 'completed' },
  { id: 10, title: 'Calculus worksheet', subject: 'Calculus', type: 'Assignment', deadline: '28 Oct', priority: 'Low', minutes: 30, status: 'completed' },
];
export const tasks = EMPTY_DEMO ? [] : allTasks;

// Study planner sample: 150 minutes available for one day.
export const availableMinutes = 150;

const allPlan = [
  { id: 1, title: 'Operating Systems assignment', minutes: 90, priority: 'High' },
  { id: 2, title: 'Database quiz', minutes: 60, priority: 'High' },
];
export const plan = EMPTY_DEMO ? [] : allPlan;

const allUnscheduled = [
  'Algorithms assignment',
  'Networks midterm',
  'Statistics worksheet',
  'Software Engineering report',
];
export const unscheduled = EMPTY_DEMO ? [] : allUnscheduled;

const allDeadlines = [
  { id: 2, title: 'Database quiz', deadline: '11 Nov' },
  { id: 3, title: 'Algorithms assignment', deadline: '13 Nov' },
  { id: 4, title: 'Networks midterm', deadline: '16 Nov' },
];
export const upcomingDeadlines = EMPTY_DEMO ? [] : allDeadlines;

export const countByStatus = (status) => tasks.filter((t) => t.status === status).length;
