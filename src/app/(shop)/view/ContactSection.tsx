"use client";

import { useState } from "react";

export function ContactSection() {
  const [done, setDone] = useState(false);
  const [agree, setAgree] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!agree) return;
    setDone(true);
  }

  return (
    <section className="relative overflow-hidden bg-surface">
      {/* 마블 느낌 배경 */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-bg via-surface to-bg" />
      <div
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full opacity-60"
        style={{ background: "radial-gradient(closest-side, var(--color-brand-soft), transparent)" }}
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <form onSubmit={submit} className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* 좌측 카피 */}
          <div>
            <p className="eyebrow text-brand">CONTACT</p>
            <h2 className="display mt-4 text-[1.9rem] font-bold leading-tight sm:text-[2.4rem]">
              대량구매·렌탈,
              <br />
              간편하게 문의하세요.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-2">
              관공서·기업·행사 현장용 무전기 대량구매와 렌탈 견적을 남겨주시면 담당자가 빠르게 안내드립니다.
            </p>

            <label className="mt-7 flex cursor-pointer items-center gap-2.5 text-sm text-ink-2">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="h-4 w-4 accent-[var(--color-brand)]" />
              <span>
                <span className="font-medium text-ink underline underline-offset-2">개인정보취급방침</span>에 동의합니다.
              </span>
            </label>

            <button
              type="submit"
              disabled={done}
              className="btn btn-primary !rounded-full mt-6 !px-8 disabled:opacity-50"
            >
              {done ? "접수되었습니다 ✓" : "온라인 문의"}
            </button>
            {done && (
              <p className="mt-4 text-sm text-muted">담당자가 확인 후 빠르게 연락드리겠습니다.</p>
            )}
          </div>

          {/* 우측 폼 */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="이름" required name="name" />
            <Field label="기관 또는 기업" required name="org" />
            <Field label="이메일" required type="email" name="email" />
            <Field label="연락처" required name="tel" />
            <div className="sm:col-span-2">
              <FieldLabel>문의사항 (1000자 이내)</FieldLabel>
              <textarea
                name="message"
                rows={5}
                maxLength={1000}
                className="w-full resize-none rounded-md border border-border bg-surface px-3.5 py-3 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft"
              />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, required, type = "text", name }: { label: string; required?: boolean; type?: string; name: string }) {
  return (
    <div>
      <FieldLabel>
        {label}
        {required && <span className="ml-0.5 text-brand">*</span>}
      </FieldLabel>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft"
      />
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="mb-1.5 block text-xs font-medium tracking-wide text-ink-2">{children}</label>;
}
