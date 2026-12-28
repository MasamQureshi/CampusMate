import { collection } from './collection';
export default collection('study_sessions', session => ({ is_done: !session.is_done }));
