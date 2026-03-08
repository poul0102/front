"use client";

import AuthForm from "@/components/domain/auth/AuthForm";
import AuthInput from "@/components/domain/auth/AuthInput";
import { LoginRequest } from "@/dto/auth.dto";
import useForm from "@/hooks/useForm";

export default function LoginPage() {
  const { form, handleChange } = useForm<LoginRequest>({
    username: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: 나중에 API 요청 자리
    console.log("login request", form);
  };

  return (
    <AuthForm
      title="로그인"
      onSubmit={handleSubmit}
      submitText="로그인"
      footerText="계정이 없으신가요?"
      footerLinkText="회원가입"
      footerLinkHref="/signup"
    >
      <label htmlFor="login-username" className="sr-only">아이디</label>
      <AuthInput
        id="login-username"
        name="username"
        placeholder="아이디"
        value={form.username}
        onChange={handleChange}
      />

      <label htmlFor="login-password" className="sr-only">비밀번호</label>
      <AuthInput
        id="login-password"
        name="password"
        type="password"
        placeholder="비밀번호"
        value={form.password}
        onChange={handleChange}
      />
    </AuthForm>
  )
}
