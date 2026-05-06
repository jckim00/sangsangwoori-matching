import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-8">
        <span className="text-2xl font-bold tracking-tight">상상우리</span>
        <div className="flex gap-6 text-xl font-medium">
          <Link href="/register" className="hover:underline hover:text-yellow-300 transition-colors">
            프로필 등록
          </Link>
          <Link href="/recommendations" className="hover:underline hover:text-yellow-300 transition-colors">
            추천 일자리
          </Link>
          <Link href="/admin" className="hover:underline hover:text-yellow-300 transition-colors">
            담당자 대시보드
          </Link>
          <Link href="/admin/jobs" className="hover:underline hover:text-yellow-300 transition-colors">
            일자리 관리
          </Link>
        </div>
      </div>
    </nav>
  );
}
