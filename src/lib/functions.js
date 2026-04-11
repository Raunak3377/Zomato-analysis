import { httpsCallable } from 'firebase/functions';
import { functions } from './firebase';

export const createFeePlan = httpsCallable(functions, 'createFeePlan');
