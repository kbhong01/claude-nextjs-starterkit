# Next.js 스타터킷

TypeScript, TailwindCSS, shadcn/ui로 만든 현대적인 웹 개발 스타터킷입니다.

## 🚀 시작하기

### 필수 요구사항

- Node.js 18.17 이상
- npm 또는 yarn

### 설치

```bash
# 의존성 설치
npm install

# 또는 yarn 사용
yarn install
```

### 개발 서버 실행

```bash
npm run dev
# 또는
yarn dev
```

http://localhost:3000 에서 애플리케이션을 확인할 수 있습니다.

## 📁 프로젝트 구조

```
project/
├── app/                     # Next.js App Router
│   ├── layout.tsx          # 루트 레이아웃
│   ├── page.tsx            # 홈페이지
│   ├── providers.tsx        # 클라이언트 프로바이더 (테마)
│   ├── docs/               # 문서 페이지
│   └── examples/           # 예제 페이지
├── components/              # React 컴포넌트
│   ├── ui/                 # shadcn/ui 컴포넌트
│   └── layout/             # 레이아웃 컴포넌트
│       └── navbar.tsx      # 네비게이션 바
├── lib/                     # 유틸리티 및 상태관리
│   ├── utils.ts            # 유틸리티 함수
│   └── store.ts            # Zustand 전역 상태
├── public/                  # 정적 파일
├── styles/                  # 전역 스타일
├── package.json             # 의존성 정의
├── tsconfig.json            # TypeScript 설정
└── tailwind.config.ts       # TailwindCSS 설정
```

## 🛠 포함된 기술 스택

### 핵심 프레임워크
- **Next.js 15** - React 기반 풀스택 프레임워크
- **React 19** - 사용자 인터페이스 라이브러리
- **TypeScript** - 타입 안전한 JavaScript

### 스타일링
- **TailwindCSS v4** - 유틸리티 기반 CSS 프레임워크
- **shadcn/ui** - 재사용 가능한 UI 컴포넌트
- **Lucide React** - 아름다운 아이콘 라이브러리

### 상태 관리 & 폼
- **Zustand** - 간단한 전역 상태 관리
- **React Hook Form** - 효율적인 폼 관리
- **Zod** - TypeScript 우선 스키마 검증

### 기타
- **next-themes** - 다크모드 지원
- **ESLint** - 코드 품질 검사
- **Prettier** - 코드 포매팅

## 📖 주요 가이드

### 1. 컴포넌트 생성

```typescript
// components/example.tsx
'use client'; // 클라이언트 컴포넌트인 경우

import { Button } from '@/components/ui/button';

export function Example() {
  return (
    <div>
      <Button>클릭하기</Button>
    </div>
  );
}
```

### 2. 페이지 생성

```typescript
// app/new-page/page.tsx
export default function NewPage() {
  return (
    <div>
      <h1>새로운 페이지</h1>
    </div>
  );
}
```

### 3. Zustand로 상태 관리

```typescript
// lib/store.ts
import { create } from 'zustand';

interface Store {
  count: number;
  increment: () => void;
}

export const useStore = create<Store>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
```

```typescript
// app/counter/page.tsx
'use client';

import { useStore } from '@/lib/store';

export default function Counter() {
  const { count, increment } = useStore();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>증가</button>
    </div>
  );
}
```

### 4. shadcn/ui 컴포넌트 추가

```bash
# 새 컴포넌트 추가
npx shadcn@latest add [component-name]

# 예시
npx shadcn@latest add card
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
```

### 5. TailwindCSS 클래스 사용

```typescript
<div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-900">
  스타일이 적용된 요소
</div>
```

### 6. 다크모드 지원

```typescript
<div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
  라이트/다크 모드 둘 다 지원
</div>
```

## 📦 사용 가능한 스크립트

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint

# 린트 자동 수정 (가능한 경우)
npm run lint -- --fix
```

## 🔧 설정

### 환경 변수

`.env.local` 파일을 만들어 환경 변수를 설정합니다:

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
DATABASE_URL=postgresql://...
```

### TypeScript 설정

`tsconfig.json`에서 path alias를 사용합니다:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

## 🚀 배포

### Vercel 배포 (권장)

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

### 다른 플랫폼

Next.js는 다양한 플랫폼에 배포할 수 있습니다:
- [Netlify](https://netlify.com)
- [AWS Amplify](https://aws.amazon.com/amplify)
- [Docker](https://nextjs.org/docs/deployment/docker)
- [자체 서버](https://nextjs.org/docs/deployment/self-hosted)

## 📚 추가 리소스

- [Next.js 문서](https://nextjs.org/docs)
- [React 문서](https://react.dev)
- [TailwindCSS 문서](https://tailwindcss.com/docs)
- [shadcn/ui 컴포넌트](https://ui.shadcn.com)
- [Zustand 문서](https://github.com/pmndrs/zustand)

## 📝 라이선스

MIT License - 자유롭게 사용할 수 있습니다.

## 💡 팁

- 컴포넌트는 최대한 작고 재사용 가능하게 작성하세요.
- TypeScript의 타입 시스템을 활용하여 버그를 줄이세요.
- 성능을 위해 적절히 `'use client'`를 사용하세요.
- 반응형 디자인을 위해 Tailwind의 반응형 클래스를 활용하세요.

---

**Happy Coding! 🎉**
