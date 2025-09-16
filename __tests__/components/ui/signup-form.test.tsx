// __tests__/components/ui/signup-form.test.tsx
// 회원가입 폼 컴포넌트의 렌더링 및 상호작용 테스트
// 사용자 입력, 유효성 검증, 에러 표시 등을 테스트
// 관련 파일: components/ui/signup-form.tsx, lib/auth/validation.ts

import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { SignupForm } from '@/components/ui/signup-form'

// 서버 액션 목킹
jest.mock('@/app/signup/actions', () => ({
  signupAction: jest.fn()
}))

describe('SignupForm', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('폼 필드들이 올바르게 렌더링되어야 한다', () => {
    render(<SignupForm />)
    
    expect(screen.getByLabelText('이메일')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호')).toBeInTheDocument()
    expect(screen.getByLabelText('비밀번호 확인')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '회원가입' })).toBeInTheDocument()
  })

  it('사용자 입력에 따라 필드 값이 업데이트되어야 한다', () => {
    render(<SignupForm />)
    
    const emailInput = screen.getByLabelText('이메일')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } })
    
    expect(emailInput).toHaveValue('test@example.com')
    expect(passwordInput).toHaveValue('password123')
    expect(confirmPasswordInput).toHaveValue('password123')
  })

  it('올바르지 않은 이메일 입력 시 에러 메시지가 표시되어야 한다', async () => {
    render(<SignupForm />)
    
    const emailInput = screen.getByLabelText('이메일')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('올바른 이메일 형식을 입력해주세요.')).toBeInTheDocument()
    })
  })

  it('비밀번호가 짧을 때 에러 메시지가 표시되어야 한다', async () => {
    render(<SignupForm />)
    
    const passwordInput = screen.getByLabelText('비밀번호')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    fireEvent.change(passwordInput, { target: { value: '123' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('비밀번호는 최소 8자 이상이어야 합니다.')).toBeInTheDocument()
    })
  })

  it('비밀번호가 일치하지 않을 때 에러 메시지가 표시되어야 한다', async () => {
    render(<SignupForm />)
    
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.change(confirmPasswordInput, { target: { value: 'different123' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('비밀번호가 일치하지 않습니다.')).toBeInTheDocument()
    })
  })

  it('로딩 중일 때 버튼이 비활성화되어야 한다', async () => {
    const { signupAction } = require('@/app/signup/actions')
    
    // 서버 액션이 오래 걸리도록 목킹
    signupAction.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 1000)))
    
    render(<SignupForm />)
    
    const emailInput = screen.getByLabelText('이메일')
    const passwordInput = screen.getByLabelText('비밀번호')
    const confirmPasswordInput = screen.getByLabelText('비밀번호 확인')
    const submitButton = screen.getByRole('button', { name: '회원가입' })
    
    // 올바른 데이터 입력
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } })
    
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('처리 중...')).toBeInTheDocument()
      expect(submitButton).toBeDisabled()
    })
  })
})
