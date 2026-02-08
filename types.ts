export interface Team {
  id: number;
  name: string;
  memberCount: number;
  // Index corresponds to the criterion index. Value is an array of individual scores (e.g. [5, 5, 4])
  scores: number[][]; 
}

export interface User {
  username: string;
  role: 'admin' | 'user';
  teamId?: number; // Only for users
  name: string; // Display name
}

// Configuration for the 10 criteria
// max represents the maximum value for a SINGLE score entry
export const SCORING_CRITERIA = [
  { id: 1, max: 5, label: 'Критерий 1' },
  { id: 2, max: 5, label: 'Критерий 2' },
  { id: 3, max: 5, label: 'Критерий 3' },
  { id: 4, max: 9, label: 'Критерий 4' },
  { id: 5, max: 5, label: 'Критерий 5' },
  { id: 6, max: 10, label: 'Критерий 6' },
  { id: 7, max: 8, label: 'Критерий 7' },
  { id: 8, max: 7, label: 'Критерий 8' },
  { id: 9, max: 15, label: 'Критерий 9' },
  { id: 10, max: 15, label: 'Критерий 10' },
];

export const INITIAL_TEAMS: Team[] = [
  { id: 1, name: 'Команда №1', memberCount: 7, scores: Array.from({ length: 10 }, () => []) },
  { id: 2, name: 'Команда №2', memberCount: 7, scores: Array.from({ length: 10 }, () => []) },
  { id: 3, name: 'Команда №3', memberCount: 7, scores: Array.from({ length: 10 }, () => []) },
  { id: 4, name: 'Команда №4', memberCount: 7, scores: Array.from({ length: 10 }, () => []) },
  { id: 5, name: 'Команда №5', memberCount: 7, scores: Array.from({ length: 10 }, () => []) },
  { id: 6, name: 'Команда №6', memberCount: 7, scores: Array.from({ length: 10 }, () => []) },
];

// Hardcoded Credentials
export const ACCOUNTS = [
  { username: 'admin', password: '1452406387', role: 'admin', name: 'Администратор', teamId: null },
  { username: 'team1', password: 'X7k2Lm', role: 'user', name: 'Команда №1', teamId: 1 },
  { username: 'team2', password: '9pQr4Z', role: 'user', name: 'Команда №2', teamId: 2 },
  { username: 'team3', password: 'Bt5v8N', role: 'user', name: 'Команда №3', teamId: 3 },
  { username: 'team4', password: 'W2j6Dx', role: 'user', name: 'Команда №4', teamId: 4 },
  { username: 'team5', password: 'H4m9Ky', role: 'user', name: 'Команда №5', teamId: 5 },
  { username: 'team6', password: 'R3c1Fv', role: 'user', name: 'Команда №6', teamId: 6 },
];