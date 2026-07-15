'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Share2, MessageCircle } from 'lucide-react';

export default function ExamplesPage() {
  const [liked, setLiked] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="mb-12 text-4xl font-bold text-slate-900 dark:text-white">
        예제
      </h1>

      {/* 버튼 예제 */}
      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
          버튼 컴포넌트
        </h2>
        <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </div>
      </section>

      {/* 상호작용 예제 */}
      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
          상호작용 예제
        </h2>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="mb-4 text-slate-600 dark:text-slate-400">
            좋아요 버튼을 클릭해보세요:
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLiked(!liked)}
              className="flex items-center gap-2 rounded-lg px-4 py-2 transition-colors hover:bg-slate-200 dark:hover:bg-slate-800"
            >
              <Heart
                className={`h-5 w-5 ${
                  liked
                    ? 'fill-red-500 text-red-500'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              />
              <span className="text-sm font-medium">
                {liked ? '좋아요!' : '좋아요'}
              </span>
            </button>
            <button className="flex items-center gap-2 rounded-lg px-4 py-2 transition-colors hover:bg-slate-200 dark:hover:bg-slate-800">
              <MessageCircle className="h-5 w-5 text-slate-600 dark:text-slate-400" />
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                댓글
              </span>
            </button>
            <button className="flex items-center gap-2 rounded-lg px-4 py-2 transition-colors hover:bg-slate-200 dark:hover:bg-slate-800">
              <Share2 className="h-5 w-5 text-slate-600 dark:text-slate-400" />
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                공유
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 폼 예제 */}
      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
          폼 예제
        </h2>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white">
                이름
              </label>
              <input
                type="text"
                placeholder="이름을 입력하세요"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white">
                이메일
              </label>
              <input
                type="email"
                placeholder="이메일을 입력하세요"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
              />
            </div>
            <Button type="submit" className="w-full">
              제출
            </Button>
          </form>
          {formData.name && formData.email && (
            <div className="mt-4 rounded-lg border-l-4 border-green-500 bg-green-50 p-3 dark:bg-green-950">
              <p className="text-sm text-green-700 dark:text-green-300">
                입력하신 정보: {formData.name} ({formData.email})
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 카드 레이아웃 예제 */}
      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
          카드 레이아웃
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div
              key={num}
              className="rounded-lg border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 h-32 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600" />
              <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">
                카드 {num}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                이것은 카드 컴포넌트의 예제입니다.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 색상 팔레트 예제 */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
          색상 팔레트
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="h-12 rounded-lg bg-blue-600" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Primary (Blue)
            </p>
          </div>
          <div className="space-y-2">
            <div className="h-12 rounded-lg bg-slate-200 dark:bg-slate-700" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Secondary (Slate)
            </p>
          </div>
          <div className="space-y-2">
            <div className="h-12 rounded-lg bg-green-600" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Success (Green)
            </p>
          </div>
          <div className="space-y-2">
            <div className="h-12 rounded-lg bg-red-600" />
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Error (Red)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
