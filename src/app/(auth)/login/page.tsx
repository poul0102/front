"use client";

import AuthForm from "@/components/domain/auth/AuthForm";
import AuthInput from "@/components/domain/auth/AuthInput";
import { LoginRequest } from "@/dto/auth.dto";
import useForm from "@/hooks/useForm";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import { useAuth } from "@/providers/auth-provider";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const { form, handleChange } = useForm<LoginRequest>({
    username: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await login(form.username, form.password);

      router.push("/");
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);

      if (error instanceof Error && error.message === "Session expired") {
        router.push("/login");
      }
    }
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
