import { useEffect, useState } from 'react';
export const formatMinutes = (total) => {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
};

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

const pad = n => String(n).padStart(2, '0');
export const day = d => [d.getFullYear(), pad(d.getMonth()+1), pad(d.getDate())].join('-');
export const time = d => pad(d.getHours()) + ':' + pad(d.getMinutes());
export const start = row => new Date(row.session_date + 'T' + row.start_time);
export function useNow() {
  const [now, set] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => set(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
export function displayTasks(rows, now) {
  return rows.map(row => ({
    ...row, deadline: new Date(row.due_at).toLocaleString(),
    status: row.status !== 'completed' && Date.parse(row.due_at) < now ? 'overdue' : row.status,
  })).sort((a,b) => Date.parse(a.due_at) - Date.parse(b.due_at));
}
