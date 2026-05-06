import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getJobs } from "@/lib/actions";
import JobForm from "./JobForm";
import DeleteButton from "./DeleteButton";

const JOB_TYPE_COLORS: Record<string, string> = {
  "경비·보안":    "bg-blue-100 text-blue-800",
  "청소·환경미화": "bg-teal-100 text-teal-800",
  "요양·돌봄":   "bg-pink-100 text-pink-800",
  "농업·임업":   "bg-green-100 text-green-800",
  "제조·생산":   "bg-orange-100 text-orange-800",
  "유통·물류":   "bg-yellow-100 text-yellow-800",
  "음식·조리":   "bg-red-100 text-red-800",
  "사무·행정":   "bg-indigo-100 text-indigo-800",
  "기타":        "bg-gray-100 text-gray-800",
};

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <div>
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-4xl font-bold text-purple-700">일자리 관리</h1>
        <Link
          href="/admin"
          className="text-lg text-gray-500 hover:text-purple-600 underline"
        >
          ← 대시보드로
        </Link>
      </div>
      <p className="text-xl text-gray-500 mb-10">
        일자리를 등록하면 시니어 프로필과 자동 매칭됩니다.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* 등록 폼 */}
        <Card className="border-2 border-purple-100 sticky top-6">
          <CardHeader>
            <CardTitle className="text-2xl">새 일자리 등록</CardTitle>
          </CardHeader>
          <CardContent>
            <JobForm />
          </CardContent>
        </Card>

        {/* 일자리 목록 */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-700">
              등록된 일자리
              <span className="ml-3 text-purple-600">{jobs.length}개</span>
            </h2>
          </div>

          {jobs.length === 0 ? (
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg py-16 text-center text-xl text-gray-400">
              등록된 일자리가 없습니다
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {jobs.map((job) => (
                <Card
                  key={job.id}
                  className="border border-gray-200 hover:border-purple-300 transition-colors"
                >
                  <CardContent className="py-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-col gap-2 flex-1 min-w-0">
                        <span className="text-xl font-semibold truncate">{job.title}</span>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-base bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                            📍 {job.region}
                          </span>
                          <span className={`text-base px-3 py-1 rounded-full font-medium ${JOB_TYPE_COLORS[job.job_type] ?? "bg-gray-100 text-gray-700"}`}>
                            {job.job_type}
                          </span>
                          <span className="text-base bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                            경력 {job.required_career}년 이상
                          </span>
                        </div>
                      </div>
                      <DeleteButton jobId={job.id} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
