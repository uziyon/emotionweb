import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req) {
  const { username, password } = await req.json();

  if (username === 'teacher' && password === '1234') {
    cookies().set('session', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7일 동안 로그인 상태 유지
    });

    return NextResponse.json({ message: 'Login successful' }, { status: 200 });
  } else {
    return NextResponse.json({ message: '아이디 또는 비밀번호가 잘못되었습니다.' }, { status: 401 });
  }
}