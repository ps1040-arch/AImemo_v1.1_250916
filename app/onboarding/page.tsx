// app/onboarding/page.tsx
// 회원가입 성공 후 온보딩 페이지 (임시 구현)
// 사용자가 회원가입 후 리다이렉트되는 페이지
// 관련 파일: app/signup/actions.ts, app/signup/page.tsx

export const metadata = {
  title: 'AI 메모장 - 환영합니다',
  description: 'AI 메모장에 오신 것을 환영합니다'
}

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 text-center">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              환영합니다! 🎉
            </h1>
            <p className="text-gray-600">
              AI 메모장에 성공적으로 가입되었습니다.
            </p>
          </div>
          
          <div className="space-y-4">
            <p className="text-sm text-gray-500">
              이메일을 확인하여 계정을 활성화해주세요.
            </p>
            
            <div className="pt-4">
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                메모 작성 시작하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
