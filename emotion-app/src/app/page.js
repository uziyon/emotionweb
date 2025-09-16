"use client";
import { useState } from "react";
import EmotionChecker from "./EmotionChecker";
export default function Home() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [checkType, setCheckType] = useState(null);
  const [submissionStatus, setSubmissionStatus] = useState({ pre: false, post: false });
  const handleStudentSelect = async (number) => {
    setSelectedStudent(number);
    setCheckType(null);
    try {
      const preResponse = await fetch(`/api/check-submission?studentNumber=${number}&checkType=pre`);
      const postResponse = await fetch(`/api/check-submission?studentNumber=${number}&checkType=post`);
      const preResult = await preResponse.json();
      const postResult = await postResponse.json();
      setSubmissionStatus({
        pre: preResult.submitted,
        post: postResult.submitted
      });
    } catch (error) {
      console.error("제출 상태 확인 중 오류 발생:", error);
    }
  };
  const handleCheckTypeSelect = (type) => {
    if (submissionStatus[type]) {
      return;
    }
    setCheckType(type);
  };
  const handleSubmissionSuccess = () => {
      setSelectedStudent(null);
      setCheckType(null);
      setSubmissionStatus({ pre: false, post: false });
  };
  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long' // 이 부분을 추가했어요
  });
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h2 className="text-2xl font-bold mb-4">{today}</h2>
      {!selectedStudent && (
        <>
          <h1 className="text-4xl font-bold mb-8">감정 체크</h1>
          <p className="text-xl">이름과 번호를 선택해주세요.</p>
          <div className="grid grid-cols-5 gap-4 mt-8">
            {[...Array(10).keys()].map(number => (
              <button
                key={number}
                className="p-4 rounded-lg text-2xl font-bold bg-blue-500 text-white"
                onClick={() => handleStudentSelect(number + 1)}
              >
                {number + 1}
              </button>
            ))}
          </div>
        </>
      )}
      {selectedStudent && !checkType && (
        <div className="flex flex-col items-center">
          <p className="text-xl mb-8">{selectedStudent}번 학생</p>
          <button
            className={`p-4 rounded-md font-bold text-lg mb-4 ${submissionStatus.pre ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-500 text-white'}`}
            onClick={() => handleCheckTypeSelect('pre')}
            disabled={submissionStatus.pre}
          >
            {submissionStatus.pre ? '사전 체크 완료' : '사전 감정 체크'}
          </button>
          <button
            className={`p-4 rounded-md font-lg ${submissionStatus.post ? 'bg-gray-400 cursor-not-allowed' : 'bg-yellow-500 text-white'}`}
            onClick={() => handleCheckTypeSelect('post')}
            disabled={submissionStatus.post}
          >
            {submissionStatus.post ? '사후 체크 완료' : '사후 감정 체크'}
          </button>
        </div>
      )}
      {selectedStudent && checkType && (
        <EmotionChecker student={selectedStudent} type={checkType} onSubmissionSuccess={handleSubmissionSuccess} />
      )}
    </main>
  );
}