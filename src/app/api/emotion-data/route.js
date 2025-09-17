import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';

export async function GET() {
  try {
    const allEmotionData = await prisma.emotionCheck.findMany();
    return NextResponse.json(allEmotionData, { status: 200 });
  } catch (error) {
    console.error('데이터 조회 중 오류 발생:', error);
    return NextResponse.json({ message: '데이터 조회에 실패했습니다.' }, { status: 500 });
  }
}