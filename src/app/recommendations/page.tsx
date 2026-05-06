import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getRecommendations } from "@/lib/actions";

// 6점=금색, 4-5점=녹색, 2-3점=회색, 1점=회색
function ScoreBadge({ score }: { score: number }) {
  const color =
    score === 6 ? "bg-yellow-500" :
    score >= 4   ? "bg-green-600" : "bg-gray-400";
  return (
    <span className={`${color} text-white text-lg font-bold px-4 py-1 rounded-full`}>
      {score}점
    </span>
  );
}

// 새 점수 체계(지역=3, 직종=2, 경력=1) 기반 역산
function ScoreBreakdown({ score }: { score: number }) {
  const hasRegion = score >= 3;
  const rem1 = score - (hasRegion ? 3 : 0);
  const hasJob = rem1 >= 2;
  const rem2 = rem1 - (hasJob ? 2 : 0);
  const hasCareer = rem2 >= 1;
  return (
    <div className="text-base text-gray-500 mt-1">
      {hasRegion && <span className="mr-2">📍 지역 일치</span>}
      {hasJob && <span className="mr-2">💼 직종 일치</span>}
      {hasCareer && <span>✅ 경력 충족</span>}
    </div>
  );
}

type Props = { searchParams: Promise<{ senior_id?: string }> };

export default async function RecommendationsPage({ searchParams }: Props) {
  const { senior_id } = await searchParams;

  if (!senior_id) {
    return (
      <div>
        <h1 className="text-4xl font-bold text-green-700 mb-2">추천 일자리 목록</h1>
        <p className="text-xl text-gray-500 mb-8">나의 경력·지역·직종에 맞는 일자리를 점수 순으로 보여드립니다.</p>
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg px-6 py-6 text-xl text-yellow-800">
          아직 프로필이 등록되지 않았습니다.{" "}
          <Link href="/register" className="font-bold underline hover:text-yellow-900">
            프로필 등록
          </Link>
          을 먼저 해주세요.
        </div>
      </div>
    );
  }

  const matches = await getRecommendations(senior_id);
  // 0점은 의미 없는 매칭이므로 제외
  const validMatches = matches.filter((m) => m.score > 0);

  return (
    <div>
      <h1 className="text-4xl font-bold text-green-700 mb-2">추천 일자리 목록</h1>
      <p className="text-xl text-gray-500 mb-8">나의 경력·지역·직종에 맞는 일자리를 점수 순으로 보여드립니다.</p>

      {/* 점수 배지 범례 */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <span className="flex items-center gap-1 text-sm text-gray-500">
          <span className="inline-block w-3 h-3 rounded-full bg-yellow-500"></span> 6점 (완벽 매칭)
        </span>
        <span className="flex items-center gap-1 text-sm text-gray-500">
          <span className="inline-block w-3 h-3 rounded-full bg-green-600"></span> 4–5점 (우수 매칭)
        </span>
        <span className="flex items-center gap-1 text-sm text-gray-500">
          <span className="inline-block w-3 h-3 rounded-full bg-gray-400"></span> 1–3점 (부분 매칭)
        </span>
      </div>

      {validMatches.length === 0 ? (
        <div className="bg-gray-50 border-2 border-gray-200 rounded-lg px-6 py-10 text-center">
          <p className="text-2xl text-gray-500 mb-4">현재 매칭되는 일자리가 없습니다.</p>
          <p className="text-base text-gray-400 mb-6">
            일자리가 등록되면 자동으로 매칭됩니다. 담당자에게 문의해 주세요.
          </p>
          <Link href="/register" className="text-xl text-blue-600 underline">
            다시 등록하기
          </Link>
        </div>
      ) : (
        <>
          <p className="text-lg text-gray-600 mb-4">
            총 <strong className="text-green-700 text-2xl">{validMatches.length}</strong>개의 추천 일자리를 찾았습니다.
          </p>
          <div className="flex flex-col gap-4">
            {validMatches.map((match, idx) => (
              <Card
                key={match.id}
                className="border-2 border-gray-200 hover:border-green-400 transition-colors"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-gray-400">#{idx + 1}</span>
                      <CardTitle className="text-2xl">{match.job.title}</CardTitle>
                    </div>
                    <ScoreBadge score={match.score} />
                  </div>
                  <ScoreBreakdown score={match.score} />
                </CardHeader>
                <CardContent className="flex gap-4">
                  <Badge variant="outline" className="text-lg px-3 py-1 border-2">
                    📍 {match.job.region}
                  </Badge>
                  <Badge variant="outline" className="text-lg px-3 py-1 border-2">
                    💼 {match.job.job_type}
                  </Badge>
                  {(match.status === "assigned" || match.status === "done") && (
                    <Badge className="text-lg px-3 py-1 bg-green-600 text-white">
                      배정 완료
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      <div className="mt-8 text-center">
        <Link href="/admin" className="text-lg text-gray-400 hover:text-purple-600 underline">
          담당자 대시보드 바로가기
        </Link>
      </div>
    </div>
  );
}
