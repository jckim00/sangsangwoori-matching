"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerSenior } from "@/lib/actions";

const REGIONS = [
  "서울", "부산", "대구", "인천", "광주", "대전", "울산",
  "경기", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주",
];

const JOB_TYPES = [
  "경비·보안", "청소·환경미화", "요양·돌봄", "농업·임업",
  "제조·생산", "유통·물류", "음식·조리", "사무·행정", "기타",
];

export default function RegisterForm() {
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => registerSenior(formData));
  }

  return (
    <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
      {/* 이름 */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="name" className="text-xl font-semibold">이름</Label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="홍길동"
          className="text-xl py-6 border-2"
          required
          disabled={isPending}
        />
      </div>

      {/* 지역 */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="region" className="text-xl font-semibold">거주 지역</Label>
        <select
          id="region"
          name="region"
          className="w-full rounded-md border-2 border-input px-4 py-4 text-xl bg-background disabled:opacity-50"
          required
          disabled={isPending}
        >
          <option value="">지역을 선택하세요</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* 희망 직종 */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="desired_job" className="text-xl font-semibold">희망 직종</Label>
        <select
          id="desired_job"
          name="desired_job"
          className="w-full rounded-md border-2 border-input px-4 py-4 text-xl bg-background disabled:opacity-50"
          required
          disabled={isPending}
        >
          <option value="">직종을 선택하세요</option>
          {JOB_TYPES.map((j) => (
            <option key={j} value={j}>{j}</option>
          ))}
        </select>
      </div>

      {/* 경력 */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="career_years" className="text-xl font-semibold">경력 (년)</Label>
        <Input
          id="career_years"
          name="career_years"
          type="number"
          min={0}
          max={50}
          defaultValue={0}
          className="text-xl py-6 border-2"
          required
          disabled={isPending}
        />
        <span className="text-base text-gray-400">* 경력이 없으시면 0을 입력해 주세요</span>
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full text-2xl py-8 bg-blue-700 hover:bg-blue-800 font-bold mt-2"
        disabled={isPending}
      >
        {isPending ? "등록 중..." : "프로필 등록하기"}
      </Button>
    </form>
  );
}
