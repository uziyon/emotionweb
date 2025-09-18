"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { TabWidget } from "../components/TabWidget.js";

function groupData(records) {
  const grouped = {};
  records.forEach((record) => {
    const date = new Date(record.createdAt).toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    if (!grouped[date]) grouped[date] = { pre: {}, post: {} };

    const targetGroup =
      record.checkType === "pre" ? grouped[date].pre : grouped[date].post;

    if (!targetGroup[record.studentNumber]) targetGroup[record.studentNumber] = [];
    targetGroup[record.studentNumber].push(record);
  });
  return grouped;
}

export default function TeacherPage() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function checkAuthentication() {
      try {
        const response = await fetch("/api/check-login-status");
        if (response.status === 200) {
          setAuthenticated(true);
          fetchData();
        } else {
          router.push("/login");
        }
      } catch (e) {
        console.error("인증 확인 오류:", e);
        router.push("/login");
      }
    }

    async function fetchData() {
      try {
        const res = await fetch("/api/emotion-data");
        if (!res.ok) throw new Error("emotion-data 응답 오류");
        const list = await res.json();
        const sorted = list.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setData(groupData(sorted));
      } catch (e) {
        console.error("데이터 로드 오류:", e);
      } finally {
        setLoading(false);
      }
    }

    checkAuthentication();
  }, [router]);

  const tabs = [
    {
      id: "emotion",
      label: "사전/사후 감정 체크",
      content: (
        <div className="w-full max-w-2xl mx-auto">
          {Object.keys(data).length > 0 ? (
            Object.keys(data).map((date) => (
              <div
                key={date}
                className="mb-8 p-6 bg-white shadow-lg rounded-lg text-black"
              >
                <h2 className="text-2xl font-bold mb-4">{date}</h2>
                <div className="flex justify-between gap-8">
                  {["pre", "post"].map((type) => (
                    <div key={type} className="w-1/2">
                      <h3 className="text-xl font-bold mb-2">
                        {type === "pre" ? "사전 감정 체크" : "사후 감정 체크"}
                      </h3>
                      {Object.keys(data[date][type]).length > 0 ? (
                        Object.keys(data[date][type]).map((studentNumber) => (
                          <div key={studentNumber} className="mb-4">
                            <p className="font-semibold text-lg">
                              {studentNumber}번 학생
                            </p>
                            {data[date][type][studentNumber].map((record) => (
                              <div
                                key={record.id}
                                className="ml-4 p-2 border-l-2 border-gray-300"
                              >
                                <p>감정: {record.emotion || "선택 안 함"}</p>
                                <p>이유: {record.reason || "없음"}</p>
                                <p className="text-xs text-gray-500">
                                  {new Date(record.createdAt).toLocaleTimeString(
                                    "ko-KR"
                                  )}
                                </p>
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
            <p className="text-center text-black">
              아직 기록된 데이터가 없습니다.
            </p>
          )}
        </div>
      ),
    },
    {
      id: "student-list",
      label: "학생 관리",
      content: <p className="text-black">학생 관리 페이지의 내용이 들어갈 곳입니다.</p>,
    },
    {
      id: "statistics",
      label: "통계",
      content: <p className="text-black">통계 페이지의 내용이 들어갈 곳입니다.</p>,
    },
  ];

  if (!authenticated) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
        <h1 className="text-4xl font-bold">인증 확인 중...</h1>
      </main>
    );
  }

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
      <TabWidget tabs={tabs} />
    </main>
  );
}
