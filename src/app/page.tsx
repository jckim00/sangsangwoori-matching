import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center gap-10 py-12">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-blue-700 mb-4">상상우리</h1>
        <p className="text-2xl text-gray-600">시니어와 일자리를 연결합니다</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <Card className="border-2 border-blue-200 hover:border-blue-500 transition-colors">
          <CardHeader>
            <CardTitle className="text-2xl text-center">프로필 등록</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-lg text-center text-gray-600">내 경력과 희망 직종을 등록하세요</p>
            <Link href="/register">
              <Button size="lg" className="text-xl py-6 px-8 bg-blue-700 hover:bg-blue-800">
                등록하러 가기
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 hover:border-green-500 transition-colors">
          <CardHeader>
            <CardTitle className="text-2xl text-center">추천 일자리</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-lg text-center text-gray-600">나에게 맞는 일자리를 확인하세요</p>
            <Link href="/recommendations">
              <Button size="lg" className="text-xl py-6 px-8 bg-green-700 hover:bg-green-800">
                목록 보기
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 hover:border-purple-500 transition-colors">
          <CardHeader>
            <CardTitle className="text-2xl text-center">담당자 대시보드</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <p className="text-lg text-center text-gray-600">매칭 현황을 관리하세요</p>
            <Link href="/admin">
              <Button size="lg" className="text-xl py-6 px-8 bg-purple-700 hover:bg-purple-800">
                대시보드 가기
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
