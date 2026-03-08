"use client";

import AuthInput from "@/components/domain/auth/AuthInput";
import { LoginRequest } from "@/dto/auth.dto";
import useForm from "@/hooks/useForm";
import Link from "next/link";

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
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-80 p-6 border rounded-lg bg-white shadow"
    >
      <h1 className="text-2xl font-bold text-center">로그인</h1>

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

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
      >
        로그인
      </button>

      <div className="text-center text-sm">
        계정이 없으신가요?{" "}
        <Link
          href="/signup"
          className="text-blue-500 hover:underline"
        >
          회원가입
        </Link>
      </div>
    </form>
  )
}
