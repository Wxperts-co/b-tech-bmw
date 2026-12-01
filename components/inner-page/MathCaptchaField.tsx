"use client";

import React, { useCallback, useEffect, useState } from "react";
import { RefreshCw, ShieldCheck } from "lucide-react";

export function useMathCaptcha() {
  const [question, setQuestion] = useState("");
  const [token, setToken] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchChallenge = useCallback(async () => {
    const res = await fetch("/api/captcha", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load captcha");
    return (await res.json()) as { question: string; token: string };
  }, []);

  const refreshCaptcha = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchChallenge();
      setQuestion(data.question);
      setToken(data.token);
      setAnswer("");
    } catch {
      setQuestion("");
      setToken("");
    } finally {
      setLoading(false);
    }
  }, [fetchChallenge]);

  useEffect(() => {
    let active = true;
    fetchChallenge()
      .then((data) => {
        if (!active) return;
        setQuestion(data.question);
        setToken(data.token);
      })
      .catch(() => {
        if (!active) return;
        setQuestion("");
        setToken("");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchChallenge]);

  return {
    question,
    token,
    answer,
    setAnswer,
    loading,
    refreshCaptcha,
  };
}

interface MathCaptchaFieldProps {
  id: string;
  question: string;
  loading: boolean;
  answer: string;
  onAnswerChange: (value: string) => void;
  onRefresh: () => void;
  inputBgClass?: string;
}

export default function MathCaptchaField({
  id,
  question,
  loading,
  answer,
  onAnswerChange,
  onRefresh,
  inputBgClass = "bg-[#f8fafc]",
}: MathCaptchaFieldProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50/80 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <label
          htmlFor={id}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-900"
        >
          <ShieldCheck className="w-4 h-4 text-[#0070c0] shrink-0" />
          <span>
            Math Captcha:{" "}
            {loading ? (
              <span className="text-gray-500 font-medium">Loading...</span>
            ) : question ? (
              <span className="inline-block rounded-md bg-sky-100 px-2 py-0.5 text-[#005596] font-extrabold">
                {question} = ?
              </span>
            ) : (
              <span className="text-red-600 font-medium">
                Unavailable (click refresh)
              </span>
            )}
          </span>
        </label>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          aria-label="Refresh math captcha"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0070c0] hover:text-[#005596] disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>New Question</span>
        </button>
      </div>

      <input
        id={id}
        type="text"
        name="captchaAnswer"
        inputMode="numeric"
        autoComplete="off"
        required
        aria-required="true"
        value={answer}
        onChange={(e) => onAnswerChange(e.target.value)}
        placeholder="Enter the answer *"
        className={`w-full rounded-xl border border-gray-200 ${inputBgClass} px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#0078d4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20`}
      />
    </div>
  );
}
