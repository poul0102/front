"use client";

import { SignUpRequest } from "@/dto/auth.dto";
import Link from "next/link";
import { useState } from "react";

export default function SignUpPage() {
  const [form, setForm] = useState<SignUpRequest>({
    username: "",
    password: "",
    name: "",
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
    console.log("signup request", form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-80 p-6 border rounded-lg bg-white shadow"
    >
      <h1 className="text-2xl font-bold text-center">회원가입</h1>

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

      <input
        name="name"
        placeholder="이름"
        aria-label="이름"
        value={form.name}
        onChange={handleChange}
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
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
