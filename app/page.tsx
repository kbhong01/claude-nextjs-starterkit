import Link from 'next/link';
import { ArrowRight, Code2, Zap, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center gap-8 px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-6 text-center">
          <h1 className="text-4xl font-bold tracking-tighter text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
            Next.js 스타터킷
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            TypeScript, TailwindCSS, shadcn/ui로 만든 현대적인 웹 개발 스타터킷.
            빠르고 쉽게 프로젝트를 시작하세요.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/docs">
              <Button size="lg">문서 보기</Button>
            </Link>
            <Link href="/examples">
              <Button variant="outline" size="lg">
                예제 확인 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 dark:text-white">
            포함된 기술
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <feature.icon className="mb-4 h-8 w-8 text-blue-600 dark:text-blue-400" />
                <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="border-t border-slate-200 px-4 py-20 dark:border-slate-800 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 dark:text-white">
            기술 스택
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techStack.map((tech) => (
              <div
                key={tech}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-center font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-slate-200 px-4 py-20 dark:border-slate-800 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">
            지금 시작하세요
          </h2>
          <p className="mb-8 text-lg text-slate-600 dark:text-slate-400">
            이 스타터킷으로 빠르게 프로젝트를 구성하고, 비즈니스 로직에 집중하세요.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/docs">
              <Button size="lg" className="w-full sm:w-auto">
                시작하기
              </Button>
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                GitHub
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 px-4 py-8 dark:border-slate-800 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center text-sm text-slate-600 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} Next.js 스타터킷. 모든 권리 보유.
          </p>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    title: 'Next.js 15',
    description: 'React 19와 최신 App Router를 지원하는 풀스택 프레임워크',
    icon: Code2,
  },
  {
    title: 'TypeScript',
    description: '타입 안전성으로 버그를 줄이고 개발 경험을 향상시킵니다.',
    icon: Code2,
  },
  {
    title: 'TailwindCSS',
    description: '유틸리티 우선 CSS 프레임워크로 빠른 스타일링을 가능하게 합니다.',
    icon: Zap,
  },
  {
    title: 'shadcn/ui',
    description: 'Headless UI 기반의 아름다운 재사용 가능한 컴포넌트 라이브러리',
    icon: Package,
  },
  {
    title: 'Zustand',
    description: '간단하고 강력한 상태 관리 솔루션',
    icon: Zap,
  },
  {
    title: 'Dark Mode',
    description: 'next-themes로 쉽게 다크모드를 지원합니다.',
    icon: Code2,
  },
];

const techStack = [
  'Next.js 15',
  'React 19',
  'TypeScript',
  'TailwindCSS v4',
  'shadcn/ui',
  'Zustand',
  'React Hook Form',
  'Zod',
  'Lucide React',
  'next-themes',
  'ESLint',
  'Prettier',
];
