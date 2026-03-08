"use client";

import { LoginRequest } from "@/dto/auth.dto";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [form, setForm] = useState<LoginRequest>({
    username: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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

      <input
        name="username"
        placeholder="아이디"
        aria-label="아이디"
        value={form.username}
        onChange={handleChange}
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        name="password"
        type="password"
        placeholder="비밀번호"
        aria-label="비밀번호"
        value={form.password}
        onChange={handleChange}
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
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
