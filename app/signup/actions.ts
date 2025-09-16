// app/signup/actions.ts
// 회원가입 서버 액션
// Supabase Auth를 사용한 회원가입 처리 및 에러 핸들링
// 관련 파일: app/signup/page.tsx, lib/supabase.ts, lib/auth/types.ts

'use server'

import { supabase } from '@/lib/supabase'
import { AuthResponse } from '@/lib/auth/types'
import { redirect } from 'next/navigation'

export async function signupAction(formData: FormData): Promise<AuthResponse> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`
      }
    })

    if (error) {
      // Supabase 에러를 사용자 친화적 메시지로 변환
      let message = '회원가입 중 오류가 발생했습니다.'
      
      if (error.message.includes('User already registered')) {
        message = '이미 가입된 이메일입니다.'
      } else if (error.message.includes('Password should be at least')) {
        message = '비밀번호는 최소 6자 이상이어야 합니다.'
      } else if (error.message.includes('Invalid email')) {
        message = '올바른 이메일 형식을 입력해주세요.'
      }

      return {
        success: false,
        message,
        errors: { general: message }
      }
    }

    if (data.user && !data.user.email_confirmed_at) {
      return {
        success: true,
        message: '회원가입이 완료되었습니다. 이메일을 확인하여 계정을 활성화해주세요.'
      }
    }

    // 성공 시 온보딩 페이지로 리다이렉트
    redirect('/onboarding')
  } catch (error) {
    console.error('Signup error:', error)
    return {
      success: false,
      message: '회원가입 중 오류가 발생했습니다. 다시 시도해주세요.',
      errors: { general: '서버 오류가 발생했습니다.' }
    }
  }
}
