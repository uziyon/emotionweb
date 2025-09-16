// src/app/api/save-emotion/route.js

import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma'; // 이 경로가 정확합니다.

export async function POST(request) {
  try {
    const data = await request.json();

    if (!data.studentNumber || !data.checkType) {
      return NextResponse.json({ message: '필수 데이터가 누락되었습니다.' }, { status: 400 });
    }

    const newEmotionCheck = await prisma.emotionCheck.create({
      data: {
        studentNumber: data.studentNumber,
        checkType: data.checkType,
        emotion: data.emotion || null,
        reason: data.reason || null,
      },
    });

    console.log('데이터베이스에 저장된 데이터:', newEmotionCheck);

    return NextResponse.json({ 
      message: '데이터가 성공적으로 저장되었습니다.',
      data: newEmotionCheck
    }, { status: 200 });

  } catch (error) {
    console.error('데이터 저장 중 오류 발생:', error);
    return NextResponse.json({ message: '데이터 저장에 실패했습니다.' }, { status: 500 });
  }
}