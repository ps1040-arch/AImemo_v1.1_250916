// app/signup/page.tsx
// 회원가입 페이지 메인 컴포넌트
// 회원가입 폼을 포함한 전체 페이지 레이아웃
// 관련 파일: components/ui/signup-form.tsx, app/signup/actions.ts, app/layout.tsx

import { SignupForm } from '@/components/ui/signup-form'
import Link from 'next/link'

export const metadata = {
  title: 'AI 메모장 - 회원가입',
  description: 'AI 메모장 서비스에 가입하여 개인 메모를 관리하세요'
}

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h1 className="text-center text-3xl font-bold text-gray-900 mb-2">
          AI 메모장
        </h1>
        <h2 className="text-center text-xl text-gray-600 mb-8">
          회원가입
        </h2>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <SignupForm />
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              이미 계정이 있으신가요?{' '}
              <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
                로그인
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
