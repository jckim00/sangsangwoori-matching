import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAdminStats } from "@/lib/actions";

function StatusBadge({ status }: { status: "unmatched" | "pending" | "assigned" }) {
  if (status === "unmatched") {
    return <Badge className="bg-red-400 text-white text-sm px-3 py-1">미매칭</Badge>;
  }
  if (status === "pending") {
    return <Badge className="bg-yellow-500 text-white text-sm px-3 py-1">매칭 대기</Badge>;
  }
  return <Badge className="bg-green-600 text-white text-sm px-3 py-1">배정 완료</Badge>;
}

function ScoreBadge({ score }: { score: number }) {
  if (score === 0) return <span className="text-gray-400 text-base">—</span>;
  const color =
    score === 6 ? "text-yellow-600 font-bold" :
    score >= 4  ? "text-green-700 font-bold" : "text-gray-600 font-semibold";
  return <span className={`text-lg ${color}`}>{score}점</span>;
}

export default async function AdminPage() {
  const { unmatched, pending, assigned, all } = await getAdminStats();

  return (
    <div>
      <h1 className="text-4xl font-bold text-purple-700 mb-2">담당자 대시보드</h1>
      <p className="text-xl text-gray-500 mb-8">시니어-일자리 매칭 현황을 한눈에 확인하고 관리합니다.</p>

      {/* 상단 집계 카드 3개 */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <Card className="border-2 bg-red-50 border-red-300 text-red-700">
          <CardContent className="flex flex-col items-center py-6">
            <span className="text-5xl font-bold">{unmatched.length}</span>
            <span className="text-xl font-semibold mt-2">미매칭 시니어</span>
            <span className="text-sm text-red-400 mt-1">매칭 없거나 전부 0점</span>
          </CardContent>
        </Card>
        <Card className="border-2 bg-yellow-50 border-yellow-300 text-yellow-700">
          <CardContent className="flex flex-col items-center py-6">
            <span className="text-5xl font-bold">{pending.length}</span>
            <span className="text-xl font-semibold mt-2">매칭 대기</span>
            <span className="text-sm text-yellow-500 mt-1">status = pending</span>
          </CardContent>
        </Card>
        <Card className="border-2 bg-green-50 border-green-300 text-green-700">
          <CardContent className="flex flex-col items-center py-6">
            <span className="text-5xl font-bold">{assigned.length}</span>
            <span className="text-xl font-semibold mt-2">배정 완료</span>
            <span className="text-sm text-green-500 mt-1">status = assigned / done</span>
          </CardContent>
        </Card>
      </div>

      {/* 하단 시니어 목록 테이블 */}
      <Card className="border-2 border-gray-200">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-3">
            전체 시니어 목록
            <span className="text-lg font-normal text-gray-400">({all.length}명)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200 bg-gray-50">
                  {["이름", "지역", "희망 직종", "최고 매칭 점수", "상태", "상세 보기"].map((h) => (
                    <th key={h} className="py-3 px-4 font-semibold text-gray-600 text-base">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {all.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-gray-400 text-lg">
                      등록된 시니어가 없습니다
                    </td>
                  </tr>
                ) : (
                  all.map(({ senior, bestScore, status }) => (
                    <tr key={senior.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 text-base font-medium">{senior.name}</td>
                      <td className="py-4 px-4 text-base">{senior.region}</td>
                      <td className="py-4 px-4 text-base">{senior.desired_job}</td>
                      <td className="py-4 px-4">
                        <ScoreBadge score={bestScore} />
                      </td>
                      <td className="py-4 px-4">
                        <StatusBadge status={status} />
                      </td>
                      <td className="py-4 px-4">
                        <Link href={`/recommendations?senior_id=${senior.id}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-sm border-purple-300 text-purple-700 hover:bg-purple-50"
                          >
                            상세 보기
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* 일자리 관리 링크 */}
      <div className="mt-6 text-center">
        <Link href="/admin/jobs" className="text-lg text-gray-400 hover:text-purple-600 underline">
          일자리 관리 페이지 바로가기 →
        </Link>
      </div>
    </div>
  );
}
