import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const SECRET = process.env.NEXTAUTH_SECRET || 'dev-secret-change-me';
const COOKIE_NAME = 'cm_admin_token';

export async function hashPassword(plain) {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

export function setAuthCookie(token) {
  cookies().set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearAuthCookie() {
  cookies().delete(COOKIE_NAME);
}

export function getAuthCookie() {
  return cookies().get(COOKIE_NAME)?.value || null;
}

export function getCurrentUser() {
  const token = getAuthCookie();
  if (!token) return null;
  return verifyToken(token);
}

export function requireAdmin() {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') return null;
  return user;
}
