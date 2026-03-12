"use client";

import AuthForm from "@/components/domain/auth/AuthForm";
import AuthInput from "@/components/domain/auth/AuthInput";
import { SignUpRequest } from "@/dto/auth.dto";
import useForm from "@/hooks/useForm";
import { signUp } from "@/lib/api/auth/signUpApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignUpPage() {
  const router = useRouter();

  const { form, handleChange } = useForm<SignUpRequest>({
    username: "",
    password: "",
    name: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await signUp(form);
      toast.success("회원가입이 완료되었습니다.");
      router.push("/login");
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    }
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
