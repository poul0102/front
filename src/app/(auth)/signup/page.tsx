"use client";

import AuthInput from "@/components/domain/auth/AuthInput";
import { SignUpRequest } from "@/dto/auth.dto";
import useForm from "@/hooks/useForm";
import Link from "next/link";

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
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-80 p-6 border rounded-lg bg-white shadow"
    >
      <h1 className="text-2xl font-bold text-center">회원가입</h1>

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

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
      >
        회원가입
      </button>

      <div className="text-center text-sm">
        이미 계정이 있으신가요?{" "}
        <Link
          href="/login"
          className="text-blue-500 hover:underline"
        >
          로그인
        </Link>
      </div>
    </form>
  )
}
