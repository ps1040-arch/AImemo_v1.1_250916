// lib/auth/types.ts
// 인증 관련 타입 정의
// 회원가입, 로그인 폼 검증 및 에러 처리를 위한 타입들
// 관련 파일: app/signup/page.tsx, app/signup/actions.ts, lib/auth/validation.ts

export interface SignupFormData {
  email: string
  password: string
  confirmPassword: string
}

export interface SignupErrors {
  email?: string
  password?: string
  confirmPassword?: string
  general?: string
}

export interface AuthResponse {
  success: boolean
  message?: string
  errors?: SignupErrors
}
