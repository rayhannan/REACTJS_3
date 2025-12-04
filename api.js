// src/api/api.js
export let genres = [
  { id: 1, name: 'Fiction' },
  { id: 2, name: 'Non-Fiction' },
];

export let authors = [
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' },
];

// Fungsi untuk Read
export const getGenres = () => [...genres];
export const getAuthors = () => [...authors];

// Fungsi untuk Create
export const addGenre = (name) => {
  const newGenre = { id: genres.length + 1, name };
  genres.push(newGenre);
  return newGenre;
};

export const addAuthor = (name) => {
  const newAuthor = { id: authors.length + 1, name };
  authors.push(newAuthor);
  return newAuthor;
};

// Fungsi untuk Update
export const updateGenre = (id, name) => {
  const g = genres.find((x) => x.id === id);
  if (!g) return null;
  g.name = name;
  return g;
};

export const updateAuthor = (id, name) => {
  const a = authors.find((x) => x.id === id);
  if (!a) return null;
  a.name = name;
  return a;
};

// Fungsi untuk Delete
export const deleteGenre = (id) => {
  const idx = genres.findIndex((x) => x.id === id);
  if (idx === -1) return false;
  genres.splice(idx, 1);
  return true;
};

export const deleteAuthor = (id) => {
  const idx = authors.findIndex((x) => x.id === id);
  if (idx === -1) return false;
  authors.splice(idx, 1);
  return true;
};

// -----------------------------
// Simple Users API (localStorage)
// -----------------------------

const USERS_KEY = "bs_users";

const readUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const writeUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getUsers = () => {
  return readUsers();
};

export const findUserByUsername = (username) => {
  const users = readUsers();
  return users.find((u) => u.username.toLowerCase() === username.toLowerCase());
};

export const findUserByEmail = (email) => {
  const users = readUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
};

export const addUser = ({ fullName, email, username, password }) => {
  const users = readUsers();
  const id = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser = { id, fullName, email, username, password, createdAt: new Date().toISOString() };
  users.push(newUser);
  writeUsers(users);
  return newUser;
};
