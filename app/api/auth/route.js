import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import User from '@/models/User';
import { verifyPassword, signToken, setAuthCookie, clearAuthCookie, hashPassword } from '@/lib/auth';

export async function POST(req) {
  try {
    const { email, password, action } = await req.json();

    if (action === 'logout') {
      clearAuthCookie();
      return NextResponse.json({ ok: true });
    }

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
    }

    await dbConnect();

    let user = await User.findOne({ email: email.toLowerCase() });

    // Bootstrap: if no users exist and credentials match env ADMIN_EMAIL/ADMIN_PASSWORD, create the admin.
    const userCount = await User.countDocuments();
    if (!user && userCount === 0) {
      const seedEmail = (process.env.ADMIN_EMAIL || '').toLowerCase();
      const seedPassword = process.env.ADMIN_PASSWORD || '';
      if (seedEmail && seedPassword && email.toLowerCase() === seedEmail && password === seedPassword) {
        user = await User.create({
          email: seedEmail,
          passwordHash: await hashPassword(seedPassword),
          name: 'Admin',
          role: 'admin',
        });
      }
    }

    if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

    const token = signToken({ sub: String(user._id), email: user.email, name: user.name, role: user.role });
    setAuthCookie(token);
    return NextResponse.json({ ok: true, user: { email: user.email, name: user.name, role: user.role } });
  } catch (e) {
    console.error('[auth] login failed:', e);

    if (!process.env.MONGODB_URI) {
      return NextResponse.json(
        { error: 'MONGODB_URI is not configured. Create .env.local and set your MongoDB connection string.' },
        { status: 500 }
      );
    }

    if (e?.message?.includes('MONGODB_URI is not defined')) {
      return NextResponse.json(
        { error: 'MONGODB_URI is not configured. Create .env.local and set your MongoDB connection string.' },
        { status: 500 }
      );
    }

    if (e?.name === 'MongooseServerSelectionError') {
      return NextResponse.json(
        { error: 'Database connection failed. Check MONGODB_URI and make sure MongoDB is reachable.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ error: 'Login failed due to a server configuration error.' }, { status: 500 });
  }
}
