"use client";

import { useState, useEffect } from "react";

function groupData(records) {
  const grouped = {};
  records.forEach(record => {
    const date = new Date(record.createdAt).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    if (!grouped[date]) {
      grouped[date] = { pre: {}, post: {} };
    }
    
    const targetGroup = (record.checkType === 'pre') ? grouped[date].pre : grouped[date].post;
    if (!targetGroup[record.studentNumber]) {
      targetGroup[record.studentNumber] = [];
    }
    targetGroup[record.studentNumber].push(record);
  });
  return grouped;
}

export default function TeacherPage() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/emotion-data');
        if (!response.ok) {
          throw new Error('네트워크 응답이 올바르지 않습니다.');
        }
        const result = await response.json();
        
        const sortedData = result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        const groupedData = groupData(sortedData);
        
        setData(groupedData);
      } catch (error) {
        console.error('데이터를 불러오는 중 오류가 발생했습니다:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
        <h1 className="text-4xl font-bold">데이터를 불러오는 중...</h1>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-8">교사 화면</h1>
      <div className="w-full max-w-2xl">
        {Object.keys(data).length > 0 ? (
          Object.keys(data).map(date => (
            <div key={date} className="mb-8 p-6 bg-white shadow-lg rounded-lg text-black">
              <h2 className="text-2xl font-bold mb-4">{date}</h2>
              <div className="flex justify-between gap-8">
                {['pre', 'post'].map(type => (
                  <div key={type} className="w-1/2">
                    <h3 className="text-xl font-bold mb-2">{type === 'pre' ? '사전 감정 체크' : '사후 감정 체크'}</h3>
                    {Object.keys(data[date][type]).length > 0 ? (
                      Object.keys(data[date][type]).map(studentNumber => (
                        <div key={studentNumber} className="mb-4">
                          <p className="font-semibold text-lg">{studentNumber}번 학생</p>
                          {data[date][type][studentNumber].map(record => (
                            <div key={record.id} className="ml-4 p-2 border-l-2 border-gray-300">
                              <p>감정: {record.emotion || '선택 안 함'}</p>
                              <p>이유: {record.reason || '없음'}</p>
                              <p className="text-xs text-gray-500">{new Date(record.createdAt).toLocaleTimeString('ko-KR')}</p>
                            </div>
                          ))}
                        </div>
                      ))
                    ) : (
                      <p>기록 없음</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-white">아직 기록된 데이터가 없습니다.</p>
        )}
      </div>
    </main>
  );
}