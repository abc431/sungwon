import { Metadata } from "next";
import Link from "next/link";
import { ParticleBackground } from "@/components/auth/ParticleBackground";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "인증 완료",
    description: "성공적으로 인증되었습니다. 곧 서비스로 이동합니다.",
};

export default function AuthSuccessPage() {
    return (
        <div className="relative flex min-h-screen flex-col overflow-hidden bg-white selection:bg-blue-100 selection:text-blue-900">
            {/* Background canvas for the drifting particles */}
            <ParticleBackground />

            {/* Minimal Header */}
            <header className="absolute top-0 z-10 flex w-full items-center justify-between p-6 md:px-12 md:py-8">
                <Link href="/" className="flex items-baseline gap-1.5 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 rounded-sm">
                    <span className="text-xl font-bold tracking-tight text-slate-900">
                        (주)성원기업사
                    </span>
                    <span className="hidden text-xs font-medium text-slate-400 sm:inline">
                        인증 시스템
                    </span>
                </Link>
                <nav className="flex items-center gap-6">
                    <Link
                        href="/#about"
                        className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
                    >
                        회사소개
                    </Link>
                    <Link
                        href="/quote"
                        className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
                    >
                        고객지원
                    </Link>
                </nav>
            </header>

            {/* Hero Centered Section */}
            <main className="z-10 flex flex-1 flex-col items-center justify-center px-4 text-center">
                <div className="mx-auto max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out fill-mode-both">

                    <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-blue-50/50 backdrop-blur-sm shadow-sm ring-1 ring-blue-100/50">
                        <svg
                            className="h-10 w-10 text-blue-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                            성공적으로 인증되었습니다
                        </h1>
                        <p className="mx-auto max-w-xl text-lg text-slate-600 sm:text-xl">
                            잠시 후 서비스 화면으로 이동합니다. 자동으로 이동하지 않으면{" "}
                            <Link
                                href="/"
                                className="font-medium text-blue-600 underline underline-offset-4 transition-colors hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-sm"
                            >
                                여기
                            </Link>
                            를 클릭하세요.
                        </p>
                    </div>

                    <div className="pt-8">
                        <Button
                            asChild
                            size="lg"
                            className="rounded-full bg-slate-900 px-8 text-base font-medium shadow-sm transition-all hover:scale-105 hover:bg-slate-800 hover:shadow-md"
                        >
                            <Link href="/">
                                홈으로 돌아가기
                            </Link>
                        </Button>
                    </div>
                </div>
            </main>

            {/* Footer Links */}
            <footer className="absolute bottom-0 z-10 flex w-full justify-center gap-8 p-6 md:p-8 text-sm text-slate-400">
                <Link href="#" className="transition-colors hover:text-slate-600">이용약관</Link>
                <Link href="#" className="transition-colors hover:text-slate-600">개인정보처리방침</Link>
            </footer>
        </div>
    );
}
