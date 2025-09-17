"use client";

import { useState } from "react";

export default function EmotionChecker({ student, type, onSubmissionSuccess }) {
  const [emotion, setEmotion] = useState(null);
  const [reason, setReason] = useState("");

  const handleSubmit = async () => {
    const submissionData = {
      studentNumber: student,
      checkType: type,
      emotion: emotion || null,
      reason: reason || null
    };

    try {
      const response = await fetch('/api/save-emotion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });

      if (response.ok) {
        alert('감정 체크가 성공적으로 제출되었습니다!');
        onSubmissionSuccess(); // 제출 성공 시 호출
      } else {
        alert('제출에 실패했습니다. 서버 오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('데이터 전송 중 오류 발생:', error);
      alert('데이터 전송 중 네트워크 오류가 발생했습니다.');
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h2 className="text-3xl font-bold mb-4">오늘의 기분을 선택해주세요.</h2>
      <div className="flex gap-4 mb-8">
        <button className="text-4xl p-2 rounded-full hover:bg-gray-200 transition-colors" onClick={() => setEmotion('😊')}>😊</button>
        <button className="text-4xl p-2 rounded-full hover:bg-gray-200 transition-colors" onClick={() => setEmotion('😄')}>😄</button>
        <button className="text-4xl p-2 rounded-full hover:bg-gray-200 transition-colors" onClick={() => setEmotion('😐')}>😐</button>
        <button className="text-4xl p-2 rounded-full hover:bg-gray-200 transition-colors" onClick={() => setEmotion('😟')}>😟</button>
        <button className="text-4xl p-2 rounded-full hover:bg-gray-200 transition-colors" onClick={() => setEmotion('😭')}>😭</button>
      </div>
      <div className="text-6xl my-8">
        {emotion || "🤔"}
      </div>
      <textarea
        className="w-full h-32 p-4 text-xl border border-gray-300 rounded-md"
        placeholder="이유를 입력해주세요."
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />
      <button
        className="mt-8 p-4 bg-blue-500 text-white rounded-md font-bold"
        onClick={handleSubmit}
      >
        제출하기
      </button>
    </div>
  );
}