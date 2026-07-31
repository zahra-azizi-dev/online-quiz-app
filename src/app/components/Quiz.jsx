/// becase use hooks   onclicks ///
"use client";
/// becase use hooks  onclicks///
import React, { useEffect, useState } from "react";
///states or کامپوننت  حافظه///
export default function Quiz({ questions, englishQuestion }) {
  ////questions, englishQuestionاین دوتا پراپ هستند که از پیج فرستاده شدن////
  /// {0:"پاریس" 1:"تهران"}///  مثل کاربر های جواب
  const [answers, setAnswers] = useState({});
  // زبان فعلی آزمون: 'fa' یا 'en'
  const [lang, setlang] = useState("fa");
  const activeQuestions = lang === "fa" ? questions : englishQuestion;
  const handleAnswer = (questionid, selectop) => {
    setAnswers((prev) => ({ ...prev, [questionid]: selectop }));
  };
  const [page, setPage] = useState(0);
  const questionsPerPage = 1;
  const startIndex = page * questionsPerPage;
  const currentQuestions = activeQuestions.slice(
    startIndex,
    startIndex + questionsPerPage,
  );
  const [showResult, setShowResult] = useState(false);
  const score = activeQuestions.filter(
    (val, index) => answers[index] === val.correctAnswer,
  ).length;
  const reviewData = activeQuestions.map((items, index) => {
    return {
      question: items.question,
      userAnswer: answers[index],
      correctAnswer: items.correctAnswer,
      isCorrect: answers[index] === items.correctAnswer,
    };
  });
  const [timeLeft, setTimeLeft] = useState(300);
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  useEffect(() => {
    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
      return () => clearInterval(timerId);
    }, 1000);
  }, []);
  useEffect(() => {
    if (timeLeft <= 0) {
      setShowResult(true);
    }
  }, [timeLeft]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedAnswers = localStorage.getItem("answers");
    const savedLang = localStorage.getItem("lang");
    const savedPage = localStorage.getItem("page");

    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers));
    }

    if (savedLang) {
      setlang(savedLang);
    }

    if (savedPage) {
      setPage(JSON.parse(savedPage));
    }
    setIsLoaded(true); /// ← این خط یعنی: "من کارم تموم شد، تابلو رو عوض کن به true"///
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem("answers", JSON.stringify(answers));
    localStorage.setItem("page", JSON.stringify(page));
    localStorage.setItem("lang", lang);
  }, [answers, lang, page, isLoaded]);

  if (showResult) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="p-10 bg-white rounded-3xl shadow-2xl text-center">
          <h2 className="text-3xl font-extrabold text-indigo-600 mb-4">
            نتیجه‌ی آزمون
          </h2>
          <p className="text-5xl font-black text-indigo-500 mb-2">
            {score} / {activeQuestions.length}
          </p>
          <p className="text-gray-400">
            {" "}
            شما {score} از {activeQuestions.length} سوال را درست پاسخ دادید.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {reviewData.map((items, index) => {
            return (
              <div
                key={index}
                className={`rounded-2xl p-5 border backdrop-blur-md shadow-lg
              ${items.isCorrect ? "border-[#66BB6A]" : "border-indigo-500"}`}
              >
                <p className="text-indigo-500font-medium mb-3">
                  {items.question}
                </p>
                <p className="text-sm text-[#0D47A1] mb-1">
                  جواب شما:{" "}
                  <span
                    className={
                      items.isCorrect ? "text-[#c46262]" : "text-[#0D47A1]"
                    }
                  >
                    {items.userAnswer || "بدون پاسخ"}
                  </span>
                </p>
                {!items.isCorrect && (
                  <p className="text-sm text-[#0D47A1] ">
                    {" "}
                    جواب درست:{" "}
                    <span className="text-[#a7eaa9]">
                      {items.correctAnswer}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div  dir={lang==='fa'? 'rtl' : 'ltr'} className="w-full max-w-2xl mx-auto ">
      <div  dir="ltr" className="fixed top-6 right-6 bg-indigo-600 rounded-full px-6 py-3 flex items-center gap-4 shadow-lg">
        <span className="text-white text-sm font-bold">⏱ Quiz Time</span>
        <div className="flex gap-2 text-white font-mono">
          <span className="bg-white/20 rounded px-2 py-1">
            {minutes < 10 ? "0" + minutes : minutes}
          </span>
          <span className="bg-white/20 rounded px-2 py-1">
            {seconds < 10 ? "0" + seconds : seconds}
          </span>
        </div>
      </div>
      <button
        onClick={() => {
          setlang(lang === "fa" ? "en" : "fa");
          setPage(0);
        }}
        className="px-4 py-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-semibold hover:bg-indigo-100 transition mb-4 border border-indigo-200"
      >
        {lang === "fa" ? "🇬🇧 English" : "🇮🇷 فارسی"}
      </button>

      {currentQuestions.map((q, index) => {
        return (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100"
          >
            <h3 className="text-xl font-extrabold text-[#4F39F6] mb-6">{q.question}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {q.options.map((op, i) => {
                const isSelected = answers[startIndex] === op;
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(startIndex, op)}
                    className={`relative text-right p-4 rounded-xl border-2 transition-all duration-200
                ${isSelected
                  ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                  : "bg-white border-gray-200 text-gray-600 hover:border-indigo-300 hover:bg-indigo-50/40"}`}
                  >
                    {" "}
                    {op}{" "}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between">
              <button
                onClick={() => setPage((prev) => prev - 1)}
                disabled={page === 0}
                className="px-6 py-3 rounded-xl bg-indigo-50 capitalize text-indigo-600 text-sm font-semibold hover:bg-indigo-100 transition mb-4 border border-indigo-200"
              >
                {" "}
                previous{" "}
              </button>
              {page === activeQuestions.length - 1 ? (
                <button
                  onClick={() => setShowResult(true)}
                  className="px-6 py-3 rounded-xl bg-[#66BB6A] text-white font-medium uppercase hover:bg-green-700 transition"
                >
                  {" "}
                  end{" "}
                </button>
              ) : (
                <button
                  onClick={() => setPage((prev) => prev + 1)}
                  className="px-6 py-3 capitalize rounded-xl bg-indigo-50 text-indigo-600 text-sm font-semibold hover:bg-indigo-100 transition mb-4 border border-indigo-200"
                >
                  {" "}
                  next
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
