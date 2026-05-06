import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getRecommendations } from "@/lib/actions";

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 90 ? "bg-green-600" :
    score >= 70 ? "bg-yellow-500" :
    score >= 50 ? "bg-orange-400" : "bg-gray-400";
  return (
    <span className={`${color} text-white text-lg font-bold px-4 py-1 rounded-full`}>
      {score}점
    </span>
  );
}

// 지역=50, 직종=40, 경력=9 → 탐욕적 역산으로 정확히 분해 가능
function ScoreBreakdown({ score }: { score: number }) {
  const hasRegion = score >= 50;
  const rem1 = score - (hasRegion ? 50 : 0);
  const hasJob = rem1 >= 40;
  const rem2 = rem1 - (hasJob ? 40 : 0);
  const hasCareer = rem2 >= 9;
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

  return (
    <div>
      <h1 className="text-4xl font-bold text-green-700 mb-2">추천 일자리 목록</h1>
      <p className="text-xl text-gray-500 mb-8">나의 경력·지역·직종에 맞는 일자리를 점수 순으로 보여드립니다.</p>

      {matches.length === 0 ? (
        <div className="bg-gray-50 border-2 border-gray-200 rounded-lg px-6 py-10 text-center">
          <p className="text-2xl text-gray-500 mb-4">조건에 맞는 일자리가 없습니다.</p>
          <Link href="/register" className="text-xl text-blue-600 underline">
            다시 등록하기
          </Link>
        </div>
      ) : (
        <>
          <p className="text-lg text-gray-600 mb-4">
            총 <strong className="text-green-700 text-2xl">{matches.length}</strong>개의 추천 일자리를 찾았습니다.
          </p>
          <div className="flex flex-col gap-4">
            {matches.map((match, idx) => (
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
                  {match.status === "assigned" && (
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
