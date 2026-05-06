"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { assignMatch } from "@/lib/actions";

export default function AssignButton({ matchId }: { matchId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      size="sm"
      className="text-base py-2 px-4 bg-green-600 hover:bg-green-700"
      disabled={isPending}
      onClick={() => startTransition(() => assignMatch(matchId))}
    >
      {isPending ? "처리 중..." : "배정하기"}
    </Button>
  );
}
