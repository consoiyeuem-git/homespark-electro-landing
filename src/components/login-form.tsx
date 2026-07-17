"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@dienmaythuydam.vn");
  const [password, setPassword] = useState("Demo@123");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setError("");

    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
      callbackUrl: "/tai-khoan",
    });

    setPending(false);

    if (result?.error) {
      setError("Thong tin dang nhap chua dung.");
      return;
    }

    router.push("/tai-khoan");
    router.refresh();
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900"
    >
      <h1 className="font-heading text-3xl font-extrabold text-slate-950 dark:text-white">
        Dang nhap
      </h1>
      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
        Tai khoan demo san sang de kiem tra dashboard va luong mua hang.
      </p>

      <div className="mt-6 space-y-4">
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none dark:bg-slate-800"
          />
        </label>
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
          Mat khau
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none dark:bg-slate-800"
          />
        </label>
        {error ? <p className="text-sm font-semibold text-rose-600">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-full bg-rose-600 px-5 py-4 text-sm font-extrabold text-white disabled:opacity-60"
        >
          {pending ? "Dang dang nhap..." : "Dang nhap bang NextAuth"}
        </button>
      </div>
    </form>
  );
}
