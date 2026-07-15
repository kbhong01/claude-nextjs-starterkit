export default function DocsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold text-slate-900 dark:text-white">
        문서
      </h1>

      <div className="prose dark:prose-invert max-w-none space-y-8">
        {/* 시작하기 */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            시작하기
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            이 스타터킷을 사용하여 프로젝트를 시작하는 방법을 설명합니다.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            1. 의존성 설치
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>npm install</code>
          </pre>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            2. 개발 서버 시작
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>npm run dev</code>
          </pre>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            http://localhost:3000 에서 애플리케이션을 확인할 수 있습니다.
          </p>
        </section>

        {/* 디렉토리 구조 */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            디렉토리 구조
          </h2>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>{`project/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # 루트 레이아웃
│   ├── page.tsx        # 홈페이지
│   ├── providers.tsx    # 클라이언트 프로바이더
│   └── docs/           # 문서 페이지
├── components/          # React 컴포넌트
│   ├── ui/             # shadcn/ui 컴포넌트
│   └── layout/         # 레이아웃 컴포넌트
├── lib/                 # 유틸리티 함수 및 스토어
│   ├── utils.ts        # 유틸리티 함수
│   └── store.ts        # Zustand 스토어
├── public/              # 정적 파일
├── styles/              # 전역 스타일
├── package.json         # 의존성 정의
└── tsconfig.json        # TypeScript 설정`}</code>
          </pre>
        </section>

        {/* 스타일링 */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            스타일링
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            이 프로젝트는 <strong>TailwindCSS v4</strong>를 사용합니다.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            Tailwind CSS 클래스 사용
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>{`<div className="flex items-center justify-between rounded-lg bg-blue-500 px-4 py-2 text-white">
  스타일이 적용된 요소
</div>`}</code>
          </pre>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            다크모드 지원
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>{`<div className="bg-white dark:bg-slate-900">
  라이트 모드에서는 흰색, 다크 모드에서는 검은색 배경
</div>`}</code>
          </pre>
        </section>

        {/* 상태 관리 */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            상태 관리 (Zustand)
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Zustand를 사용하여 전역 상태를 관리합니다.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            스토어 정의
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>{`import { create } from 'zustand';

interface AppState {
  count: number;
  increment: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));`}</code>
          </pre>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            스토어 사용
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>{`'use client';

import { useAppStore } from '@/lib/store';

export default function Counter() {
  const { count, increment } = useAppStore();

  return (
    <div>
      <p>카운트: {count}</p>
      <button onClick={increment}>증가</button>
    </div>
  );
}`}</code>
          </pre>
        </section>

        {/* UI 컴포넌트 */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            UI 컴포넌트 (shadcn/ui)
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            shadcn/ui에서 제공하는 컴포넌트를 추가하고 사용합니다.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            컴포넌트 추가
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>npx shadcn@latest add button</code>
          </pre>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            컴포넌트 사용
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>{`import { Button } from '@/components/ui/button';

export default function Example() {
  return <Button onClick={() => alert('클릭됨!')}>클릭하기</Button>;
}`}</code>
          </pre>
        </section>

        {/* 배포 */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            배포
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            프로덕션 빌드 및 배포하는 방법입니다.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            빌드
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>npm run build</code>
          </pre>

          <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">
            프로덕션 실행
          </h3>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-900 p-4 text-slate-100">
            <code>npm run start</code>
          </pre>
        </section>
      </div>
    </div>
  );
}
