import { collection } from './collection';
export default collection('tasks', task => ({
  status: task.status === 'completed' ? 'pending' : 'completed',
}));
