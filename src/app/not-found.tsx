import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-[60vh] items-center justify-center bg-slate-50">
        <div className="container py-16 text-center">
          <p className="text-6xl font-bold text-primary-600">404</p>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            페이지를 찾을 수 없습니다
          </h1>
          <p className="mt-2 text-slate-600">
            요청하신 페이지가 삭제되었거나 주소가 변경되었을 수 있습니다.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/">홈으로 돌아가기</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/quote">견적 문의하기</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
