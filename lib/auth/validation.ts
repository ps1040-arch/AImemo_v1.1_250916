// lib/auth/validation.ts
// 이메일과 비밀번호 유효성 검증 로직
// 클라이언트 사이드 폼 검증을 위한 유틸리티 함수들
// 관련 파일: app/signup/page.tsx, components/ui/signup-form.tsx, lib/auth/types.ts

import { SignupFormData, SignupErrors } from './types'

export function validateEmail(email: string): string | null {
  if (!email) {
    return '이메일을 입력해주세요.'
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return '올바른 이메일 형식을 입력해주세요.'
  }
  
  return null
}

export function validatePassword(password: string): string | null {
  if (!password) {
    return '비밀번호를 입력해주세요.'
  }
  
  if (password.length < 8) {
    return '비밀번호는 최소 8자 이상이어야 합니다.'
  }
  
  // 최소 하나의 숫자와 하나의 문자를 포함해야 함
  const hasNumber = /\d/.test(password)
  const hasLetter = /[a-zA-Z]/.test(password)
  
  if (!hasNumber || !hasLetter) {
    return '비밀번호는 문자와 숫자를 모두 포함해야 합니다.'
  }
  
  return null
}

export function validateConfirmPassword(password: string, confirmPassword: string): string | null {
  if (!confirmPassword) {
    return '비밀번호 확인을 입력해주세요.'
  }
  
  if (password !== confirmPassword) {
    return '비밀번호가 일치하지 않습니다.'
  }
  
  return null
}

export function validateSignupForm(formData: SignupFormData): SignupErrors {
  const errors: SignupErrors = {}
  
  const emailError = validateEmail(formData.email)
  if (emailError) {
    errors.email = emailError
  }
  
  const passwordError = validatePassword(formData.password)
  if (passwordError) {
    errors.password = passwordError
  }
  
  const confirmPasswordError = validateConfirmPassword(formData.password, formData.confirmPassword)
  if (confirmPasswordError) {
    errors.confirmPassword = confirmPasswordError
  }
  
  return errors
}
