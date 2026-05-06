"use client";

import { useTransition } from "react";
import { deleteJob } from "@/lib/actions";

export default function DeleteButton({ jobId }: { jobId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      className="text-red-500 hover:text-red-700 text-base font-medium disabled:opacity-40 disabled:cursor-not-allowed"
      disabled={isPending}
      onClick={() => startTransition(() => deleteJob(jobId))}
    >
      {isPending ? "삭제 중..." : "삭제"}
    </button>
  );
}
