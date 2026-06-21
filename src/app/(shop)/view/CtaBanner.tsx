"use client";

import { useState } from "react";

export function CtaBanner() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  }

  return (
    <div className="overflow-hidden rounded-[20px] bg-ink px-7 py-10 text-surface sm:px-12 sm:py-12">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="display text-[1.7rem] leading-tight sm:text-[2.1rem]">
            새로운 무전기,
            <br />
            가장 먼저 받아보세요
          </h2>

          {done ? (
            <p className="mt-6 text-sm text-surface/80">
              ✓ <span className="font-medium text-surface">{email}</span> 으로 신상품·할인 소식을 보내드릴게요.
            </p>
          ) : (
            <form onSubmit={submit} className="mt-6 flex max-w-md items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일 주소"
                className="min-w-0 flex-1 rounded-md border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-surface placeholder:text-surface/45 focus:border-white/50 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-surface px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-surface/90"
              >
                신청
              </button>
            </form>
          )}
        </div>

        <div className="lg:pl-10">
          <p className="text-sm font-medium text-surface">무전기마트의 약속</p>
          <p className="mt-2 text-sm leading-relaxed text-surface/65">
            생활용부터 업무용·LTE까지, 현장에 꼭 맞는 무전기를 골라드립니다. 신상품 입고와 한정 할인 소식을
            메일로 가장 먼저 전해드려요.
          </p>
        </div>
      </div>
    </div>
  );
}
