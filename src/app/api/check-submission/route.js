// src/app/api/check-submission/route.js

import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const studentNumber = parseInt(searchParams.get('studentNumber'));
  const checkType = searchParams.get('checkType');
  
  if (!studentNumber || !checkType) {
    return NextResponse.json({ error: '필수 매개변수가 누락되었습니다.' }, { status: 400 });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  try {
    const existingRecord = await prisma.emotionCheck.findFirst({
      where: {
        studentNumber: studentNumber,
        checkType: checkType,
        createdAt: {
          gte: today,
          lt: tomorrow,
        },
      },
    });

    return NextResponse.json({ submitted: !!existingRecord });
  } catch (error) {
    console.error('제출 기록 확인 중 오류 발생:', error);
    return NextResponse.json({ error: '서버 오류' }, { status: 500 });
  }
}