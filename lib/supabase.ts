// lib/supabase.ts
// Supabase 클라이언트 설정 및 초기화를 담당
// 인증 및 데이터베이스 연결을 위한 중앙 집중식 설정
// 관련 파일: app/signup/page.tsx, app/signup/actions.ts, lib/auth/types.ts

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
