"use client";

import { useTransition, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createJob } from "@/lib/actions";

const REGIONS = [
  "서울", "부산", "대구", "인천", "광주", "대전", "울산",
  "경기", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주",
];

const JOB_TYPES = [
  "경비·보안", "청소·환경미화", "요양·돌봄", "농업·임업",
  "제조·생산", "유통·물류", "음식·조리", "사무·행정", "기타",
];

export default function JobForm() {
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await createJob(formData);
      formRef.current?.reset();
    });
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* 일자리 명칭 */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="title" className="text-lg font-semibold">일자리 명칭</Label>
        <Input
          id="title"
          name="title"
          type="text"
          placeholder="예) 아파트 경비원"
          className="text-lg py-5 border-2"
          required
          disabled={isPending}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 지역 */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="region" className="text-lg font-semibold">지역</Label>
          <select
            id="region"
            name="region"
            className="w-full rounded-md border-2 border-input px-4 py-3 text-lg bg-background disabled:opacity-50"
            required
            disabled={isPending}
          >
            <option value="">지역 선택</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        {/* 직종 */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="job_type" className="text-lg font-semibold">직종</Label>
          <select
            id="job_type"
            name="job_type"
            className="w-full rounded-md border-2 border-input px-4 py-3 text-lg bg-background disabled:opacity-50"
            required
            disabled={isPending}
          >
            <option value="">직종 선택</option>
            {JOB_TYPES.map((j) => (
              <option key={j} value={j}>{j}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 필요 경력 */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="required_career" className="text-lg font-semibold">
          필요 경력 (년)
        </Label>
        <Input
          id="required_career"
          name="required_career"
          type="number"
          min={0}
          max={30}
          defaultValue={0}
          className="text-lg py-5 border-2"
          required
          disabled={isPending}
        />
        <span className="text-sm text-gray-400">* 경력 무관이면 0을 입력하세요</span>
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full text-xl py-7 bg-purple-700 hover:bg-purple-800 font-bold"
        disabled={isPending}
      >
        {isPending ? "등록 중..." : "일자리 등록"}
      </Button>
    </form>
  );
}
