import { User, QuizProgress } from '@/types/quiz';

const USERS_KEY = 'driving_quiz_users';
const MAX_USERS = 12;
const PROGRESS_KEY = 'driving_quiz_progress';

export const storageUtils = {
  // User Management
  getUsers(): User[] {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUser(user: User): boolean {
    const users = this.getUsers();
    const existingIndex = users.findIndex(u => u.id === user.id);
    
    if (existingIndex >= 0) {
      users[existingIndex] = user;
    } else {
      if (users.length >= MAX_USERS) {
        return false;
      }
      users.push(user);
    }
    
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  },

  getUserById(id: string): User | null {
    const users = this.getUsers();
    return users.find(u => u.id === id) || null;
  },

  deleteUser(id: string): void {
    const users = this.getUsers().filter(u => u.id !== id);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.removeItem(`${PROGRESS_KEY}_${id}`);
  },

  createUser(username: string): User | null {
    const users = this.getUsers();
    if (users.length >= MAX_USERS) {
      return null;
    }

    const newUser: User = {
      id: Date.now().toString(),
      username,
      currentCategory: 'rules',
      currentLevel: 1,
      totalPoints: 0,
      completedLevels: [],
      lastAccessed: new Date().toISOString(),
    };

    this.saveUser(newUser);
    return newUser;
  },

  // Progress Management
  getProgress(userId: string): QuizProgress | null {
    const data = localStorage.getItem(`${PROGRESS_KEY}_${userId}`);
    return data ? JSON.parse(data) : null;
  },

  saveProgress(userId: string, progress: QuizProgress): void {
    localStorage.setItem(`${PROGRESS_KEY}_${userId}`, JSON.stringify(progress));
  },

  clearProgress(userId: string): void {
    localStorage.removeItem(`${PROGRESS_KEY}_${userId}`);
  },

  // Clear all data
  clearAllData(): void {
    localStorage.removeItem(USERS_KEY);
    const users = this.getUsers();
    users.forEach(user => {
      localStorage.removeItem(`${PROGRESS_KEY}_${user.id}`);
    });
  },
};