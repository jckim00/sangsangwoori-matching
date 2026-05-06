"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import type { Senior, Job } from "./supabase";

function makeSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

// 규칙 기반 점수 계산 (최대 99점)
// 지역=50, 직종=40, 경력=9 → 모든 조합이 유일한 값을 가져 역산 가능
function computeScore(senior: Senior, job: Job): number {
  let score = 0;
  if (senior.region === job.region) score += 50;         // 지역 일치
  if (senior.desired_job === job.job_type) score += 40;  // 직종 일치
  if (senior.career_years >= job.required_career) score += 9; // 경력 충족
  return score;
}

export async function registerSenior(formData: FormData) {
  const supabase = makeSupabase();

  const name = formData.get("name") as string;
  const region = formData.get("region") as string;
  const desired_job = formData.get("desired_job") as string;
  const career_years = parseInt(formData.get("career_years") as string, 10);

  if (!name || !region || !desired_job || isNaN(career_years)) {
    throw new Error("모든 항목을 입력해 주세요.");
  }

  // 시니어 등록
  const { data: senior, error: seniorError } = await supabase
    .from("seniors")
    .insert({ name, region, desired_job, career_years })
    .select()
    .single();

  if (seniorError || !senior) throw new Error("프로필 등록에 실패했습니다.");

  // 전체 일자리 조회
  const { data: jobs, error: jobsError } = await supabase
    .from("jobs")
    .select("*");

  if (jobsError || !jobs) throw new Error("일자리 데이터를 불러올 수 없습니다.");

  // 매칭 점수 계산 후 score > 0인 것만 저장 (상위 5개)
  const scoredMatches = jobs
    .map((job) => ({ job_id: job.id, score: computeScore(senior, job) }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  if (scoredMatches.length > 0) {
    await supabase.from("matches").insert(
      scoredMatches.map((m) => ({
        senior_id: senior.id,
        job_id: m.job_id,
        score: m.score,
        status: "pending",
      }))
    );
  }

  redirect(`/recommendations?senior_id=${senior.id}`);
}

export type MatchWithJob = {
  id: string;
  score: number;
  status: "pending" | "assigned";
  job: Pick<Job, "title" | "region" | "job_type">;
};

export async function getRecommendations(seniorId: string): Promise<MatchWithJob[]> {
  const supabase = makeSupabase();
  const { data, error } = await supabase
    .from("matches")
    .select("id, score, status, job:jobs(title, region, job_type)")
    .eq("senior_id", seniorId)
    .order("score", { ascending: false });

  if (error || !data) return [];
  return data as unknown as MatchWithJob[];
}

export type SeniorWithBestMatch = {
  senior: Senior;
  bestMatch: { id: string; score: number; job_title: string } | null;
};

export async function getAdminStats() {
  const supabase = makeSupabase();

  // 전체 시니어
  const { data: allSeniors } = await supabase
    .from("seniors")
    .select("*")
    .order("created_at", { ascending: false });

  // 전체 매칭 (job 이름 포함)
  const { data: allMatches } = await supabase
    .from("matches")
    .select("id, senior_id, score, status, job:jobs(title)");

  const seniors: Senior[] = allSeniors ?? [];
  const matches = allMatches ?? [];

  const matchBySenior = new Map<string, typeof matches>();
  for (const m of matches) {
    if (!matchBySenior.has(m.senior_id)) matchBySenior.set(m.senior_id, []);
    matchBySenior.get(m.senior_id)!.push(m);
  }

  const unmatched: Senior[] = [];
  const pending: Array<{ senior: Senior; match: (typeof matches)[0] }> = [];
  const assigned: Array<{ senior: Senior; match: (typeof matches)[0] }> = [];

  for (const senior of seniors) {
    const seniorMatches = matchBySenior.get(senior.id) ?? [];
    if (seniorMatches.length === 0) {
      unmatched.push(senior);
    } else {
      const assignedMatch = seniorMatches.find((m) => m.status === "assigned");
      if (assignedMatch) {
        assigned.push({ senior, match: assignedMatch });
      } else {
        // pending 중 최고 점수
        const best = seniorMatches.sort((a, b) => b.score - a.score)[0];
        pending.push({ senior, match: best });
      }
    }
  }

  return { unmatched, pending, assigned };
}

export async function assignMatch(matchId: string) {
  const supabase = makeSupabase();
  await supabase
    .from("matches")
    .update({ status: "assigned" })
    .eq("id", matchId);
  revalidatePath("/admin");
}

export async function getJobs(): Promise<Job[]> {
  const supabase = makeSupabase();
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data as Job[];
}

export async function createJob(formData: FormData) {
  const supabase = makeSupabase();

  const title = formData.get("title") as string;
  const region = formData.get("region") as string;
  const job_type = formData.get("job_type") as string;
  const required_career = parseInt(formData.get("required_career") as string, 10);

  if (!title || !region || !job_type || isNaN(required_career)) {
    throw new Error("모든 항목을 입력해 주세요.");
  }

  // 새 일자리 저장
  const { data: newJob, error } = await supabase
    .from("jobs")
    .insert({ title, region, job_type, required_career })
    .select()
    .single();

  if (error || !newJob) throw new Error("일자리 등록에 실패했습니다.");

  // 기존 시니어 전원과 새 일자리를 매칭
  const { data: allSeniors } = await supabase.from("seniors").select("*");
  if (allSeniors && allSeniors.length > 0) {
    const newMatches = (allSeniors as Senior[])
      .map((senior) => ({
        senior_id: senior.id,
        score: computeScore(senior, newJob as Job),
      }))
      .filter((m) => m.score > 0)
      .map((m) => ({
        senior_id: m.senior_id,
        job_id: newJob.id,
        score: m.score,
        status: "pending",
      }));

    if (newMatches.length > 0) {
      await supabase.from("matches").insert(newMatches);
    }
  }

  revalidatePath("/admin/jobs");
  revalidatePath("/admin");
}

export async function deleteJob(jobId: string) {
  const supabase = makeSupabase();
  // 연관 matches도 CASCADE로 삭제됨
  await supabase.from("jobs").delete().eq("id", jobId);
  revalidatePath("/admin/jobs");
}
