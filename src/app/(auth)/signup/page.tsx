"use client";

import AuthForm from "@/components/domain/auth/AuthForm";
import AuthInput from "@/components/domain/auth/AuthInput";
import { SignUpRequest } from "@/dto/auth.dto";
import useForm from "@/hooks/useForm";

export default function SignUpPage() {
  const { form, handleChange } = useForm<SignUpRequest>({
    username: "",
    password: "",
    name: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: 나중에 API 요청 자리
    console.log("signup request", form);
  };

  return (
    <AuthForm
      title="회원가입"
      onSubmit={handleSubmit}
      submitText="회원가입"
      footerText="이미 계정이 있으신가요?"
      footerLinkText="로그인"
      footerLinkHref="/login"
    >
      <label htmlFor="signup-username" className="sr-only">아이디</label>
      <AuthInput
        id="signup-username"
        name="username"
        placeholder="아이디"
        aria-label="아이디"
        value={form.username}
        onChange={handleChange}
      />

      <label htmlFor="signup-password" className="sr-only">비밀번호</label>
      <AuthInput
        id="signup-password"
        name="password"
        type="password"
        placeholder="비밀번호"
        value={form.password}
        onChange={handleChange}
      />

      <label htmlFor="signup-name" className="sr-only">이름</label>
      <AuthInput
        id="signup-name"
        name="name"
        placeholder="이름"
        value={form.name}
        onChange={handleChange}
      />
    </AuthForm>
  )
}
