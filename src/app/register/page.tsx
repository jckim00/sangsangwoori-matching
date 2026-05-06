import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold text-blue-700 mb-2">시니어 프로필 등록</h1>
      <p className="text-xl text-gray-500 mb-8">정보를 입력하시면 맞춤 일자리를 추천해 드립니다.</p>

      <Card className="border-2 border-blue-100">
        <CardHeader>
          <CardTitle className="text-2xl">기본 정보 입력</CardTitle>
        </CardHeader>
        <CardContent>
          <RegisterForm />
        </CardContent>
      </Card>
    </div>
  );
}
