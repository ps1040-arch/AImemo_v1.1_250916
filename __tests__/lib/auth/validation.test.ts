// __tests__/lib/auth/validation.test.ts
// 인증 유효성 검증 함수들의 단위 테스트
// 이메일, 비밀번호 검증 로직의 정확성을 테스트
// 관련 파일: lib/auth/validation.ts, lib/auth/types.ts

import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateSignupForm
} from '@/lib/auth/validation'

describe('validateEmail', () => {
  it('빈 이메일에 대해 에러를 반환해야 한다', () => {
    expect(validateEmail('')).toBe('이메일을 입력해주세요.')
  })

  it('올바르지 않은 이메일 형식에 대해 에러를 반환해야 한다', () => {
    expect(validateEmail('invalid-email')).toBe('올바른 이메일 형식을 입력해주세요.')
    expect(validateEmail('test@')).toBe('올바른 이메일 형식을 입력해주세요.')
    expect(validateEmail('@test.com')).toBe('올바른 이메일 형식을 입력해주세요.')
  })

  it('올바른 이메일 형식에 대해 null을 반환해야 한다', () => {
    expect(validateEmail('test@example.com')).toBeNull()
    expect(validateEmail('user.name+tag@domain.co.kr')).toBeNull()
  })
})

describe('validatePassword', () => {
  it('빈 비밀번호에 대해 에러를 반환해야 한다', () => {
    expect(validatePassword('')).toBe('비밀번호를 입력해주세요.')
  })

  it('8자 미만의 비밀번호에 대해 에러를 반환해야 한다', () => {
    expect(validatePassword('1234567')).toBe('비밀번호는 최소 8자 이상이어야 합니다.')
  })

  it('숫자가 없는 비밀번호에 대해 에러를 반환해야 한다', () => {
    expect(validatePassword('abcdefgh')).toBe('비밀번호는 문자와 숫자를 모두 포함해야 합니다.')
  })

  it('문자가 없는 비밀번호에 대해 에러를 반환해야 한다', () => {
    expect(validatePassword('12345678')).toBe('비밀번호는 문자와 숫자를 모두 포함해야 합니다.')
  })

  it('올바른 비밀번호에 대해 null을 반환해야 한다', () => {
    expect(validatePassword('password123')).toBeNull()
    expect(validatePassword('Test1234')).toBeNull()
  })
})

describe('validateConfirmPassword', () => {
  it('빈 비밀번호 확인에 대해 에러를 반환해야 한다', () => {
    expect(validateConfirmPassword('password123', '')).toBe('비밀번호 확인을 입력해주세요.')
  })

  it('비밀번호가 일치하지 않을 때 에러를 반환해야 한다', () => {
    expect(validateConfirmPassword('password123', 'password456')).toBe('비밀번호가 일치하지 않습니다.')
  })

  it('비밀번호가 일치할 때 null을 반환해야 한다', () => {
    expect(validateConfirmPassword('password123', 'password123')).toBeNull()
  })
})

describe('validateSignupForm', () => {
  it('모든 필드가 올바를 때 빈 객체를 반환해야 한다', () => {
    const formData = {
      email: 'test@example.com',
      password: 'password123',
      confirmPassword: 'password123'
    }
    expect(validateSignupForm(formData)).toEqual({})
  })

  it('모든 필드에 에러가 있을 때 모든 에러를 반환해야 한다', () => {
    const formData = {
      email: 'invalid-email',
      password: '123',
      confirmPassword: 'different'
    }
    const errors = validateSignupForm(formData)
    
    expect(errors.email).toBeDefined()
    expect(errors.password).toBeDefined()
    expect(errors.confirmPassword).toBeDefined()
  })
})
