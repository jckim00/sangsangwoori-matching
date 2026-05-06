import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAdminStats } from "@/lib/actions";
import type { Senior } from "@/lib/supabase";
import AssignButton from "./AssignButton";

function SeniorRow({ senior }: { senior: Senior }) {
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="py-4 px-4 text-lg font-medium">{senior.name}</td>
      <td className="py-4 px-4 text-lg">{senior.region}</td>
      <td className="py-4 px-4 text-lg">{senior.desired_job}</td>
      <td className="py-4 px-4 text-lg">{senior.career_years}년</td>
      <td className="py-4 px-4">
        <Badge className="bg-red-400 text-white text-base px-3 py-1">미매칭</Badge>
      </td>
    </tr>
  );
}

const COL_HEADERS = ["이름", "지역", "희망 직종", "경력", "추천 일자리", "점수", "액션"];

export default async function AdminPage() {
  const { unmatched, pending, assigned } = await getAdminStats();

  return (
    <div>
      <h1 className="text-4xl font-bold text-purple-700 mb-2">담당자 대시보드</h1>
      <p className="text-xl text-gray-500 mb-8">시니어-일자리 매칭 현황을 한눈에 확인하고 관리합니다.</p>

      {/* 통계 카드 */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <Card className="border-2 bg-red-100 border-red-300 text-red-700">
          <CardContent className="flex flex-col items-center py-6">
            <span className="text-5xl font-bold">{unmatched.length}</span>
            <span className="text-xl font-semibold mt-2">미매칭</span>
          </CardContent>
        </Card>
        <Card className="border-2 bg-yellow-100 border-yellow-300 text-yellow-700">
          <CardContent className="flex flex-col items-center py-6">
            <span className="text-5xl font-bold">{pending.length}</span>
            <span className="text-xl font-semibold mt-2">매칭 대기</span>
          </CardContent>
        </Card>
        <Card className="border-2 bg-green-100 border-green-300 text-green-700">
          <CardContent className="flex flex-col items-center py-6">
            <span className="text-5xl font-bold">{assigned.length}</span>
            <span className="text-xl font-semibold mt-2">배정 완료</span>
          </CardContent>
        </Card>
      </div>

      {/* 미매칭 */}
      <Card className="border-2 border-red-200 mb-6">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-3">
            <Badge className="bg-red-500 text-white text-lg px-3 py-1">미매칭</Badge>
            매칭이 필요한 시니어
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  {["이름", "지역", "희망 직종", "경력", "상태"].map((h) => (
                    <th key={h} className="py-3 px-4 font-semibold text-gray-600 text-lg">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {unmatched.length === 0 ? (
                  <tr><td colSpan={5} className="py-8 text-center text-gray-400 text-lg">미매칭 시니어가 없습니다</td></tr>
                ) : (
                  unmatched.map((s) => <SeniorRow key={s.id} senior={s} />)
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* 매칭 대기 */}
      <Card className="border-2 border-yellow-200 mb-6">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-3">
            <Badge className="bg-yellow-500 text-white text-lg px-3 py-1">매칭 대기</Badge>
            배정 검토 중인 시니어
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  {COL_HEADERS.map((h) => (
                    <th key={h} className="py-3 px-4 font-semibold text-gray-600 text-lg">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pending.length === 0 ? (
                  <tr><td colSpan={7} className="py-8 text-center text-gray-400 text-lg">매칭 대기 시니어가 없습니다</td></tr>
                ) : (
                  pending.map(({ senior, match }) => (
                    <tr key={senior.id} className="border-b border-gray-100 hover:bg-yellow-50">
                      <td className="py-4 px-4 text-lg font-medium">{senior.name}</td>
                      <td className="py-4 px-4 text-lg">{senior.region}</td>
                      <td className="py-4 px-4 text-lg">{senior.desired_job}</td>
                      <td className="py-4 px-4 text-lg">{senior.career_years}년</td>
                      <td className="py-4 px-4 text-lg">
                        {(match.job as unknown as { title: string })?.title ?? "-"}
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-bold text-lg text-yellow-700">{match.score}점</span>
                      </td>
                      <td className="py-4 px-4">
                        <AssignButton matchId={match.id} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* 배정 완료 */}
      <Card className="border-2 border-green-200 mb-6">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-3">
            <Badge className="bg-green-600 text-white text-lg px-3 py-1">배정 완료</Badge>
            배정이 완료된 매칭
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  {["이름", "지역", "희망 직종", "경력", "배정 일자리", "점수", "상태"].map((h) => (
                    <th key={h} className="py-3 px-4 font-semibold text-gray-600 text-lg">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {assigned.length === 0 ? (
                  <tr><td colSpan={7} className="py-8 text-center text-gray-400 text-lg">배정 완료된 시니어가 없습니다</td></tr>
                ) : (
                  assigned.map(({ senior, match }) => (
                    <tr key={senior.id} className="border-b border-gray-100 hover:bg-green-50">
                      <td className="py-4 px-4 text-lg font-medium">{senior.name}</td>
                      <td className="py-4 px-4 text-lg">{senior.region}</td>
                      <td className="py-4 px-4 text-lg">{senior.desired_job}</td>
                      <td className="py-4 px-4 text-lg">{senior.career_years}년</td>
                      <td className="py-4 px-4 text-lg">
                        {(match.job as unknown as { title: string })?.title ?? "-"}
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-bold text-lg text-green-700">{match.score}점</span>
                      </td>
                      <td className="py-4 px-4">
                        <Badge className="bg-green-600 text-white text-base px-3 py-1">배정 완료</Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
