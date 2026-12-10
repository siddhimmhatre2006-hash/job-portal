const USERS_KEY = 'careerconnect-demo-users';
const SESSION_KEY = 'careerconnect-demo-session';

function readUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

export const authService = {
  current() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; }
  },
  register({ name, email, role }) {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readUsers();
    if (users.some(user => user.email === normalizedEmail)) throw new Error('An account with this email already exists. Please log in.');
    const user = { name: name.trim(), email: normalizedEmail, role };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  },
  login({ email, password }) {
    if (!password) throw new Error('Enter your password.');
    const normalizedEmail = email.trim().toLowerCase();
    const user = readUsers().find(candidate => candidate.email === normalizedEmail);
    if (!user) throw new Error('No demo account found for this email. Create an account first.');
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  },
  logout() { localStorage.removeItem(SESSION_KEY); },
};
