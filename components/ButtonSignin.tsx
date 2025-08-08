/* eslint-disable @next/next/no-img-element */
"use client";

import { useSession, signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, LogIn } from "lucide-react";

// 儿童绘本网站的登录按钮组件
const ButtonSignin = ({
  text = "登录",
  extraStyle,
}: {
  text?: string;
  extraStyle?: string;
}) => {
  const router = useRouter();
  const { data: session, status } = useSession();

  const handleClick = () => {
    if (status === "authenticated") {
      router.push("/profile");
    } else {
      signIn(undefined, { callbackUrl: "/profile" });
    }
  };

  if (status === "authenticated") {
    return (
      <Link
        href="/profile"
        className={`flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors ${extraStyle || ""}`}
      >
        {session.user?.image ? (
          <img
            src={session.user?.image}
            alt={session.user?.name || "用户头像"}
            className="w-6 h-6 rounded-full shrink-0"
            referrerPolicy="no-referrer"
            width={24}
            height={24}
          />
        ) : (
          <div className="w-6 h-6 bg-purple-300 flex justify-center items-center rounded-full shrink-0">
            <User className="w-4 h-4" />
          </div>
        )}
        <span className="hidden sm:inline">
          {session.user?.name || session.user?.email || "我的账户"}
        </span>
      </Link>
    );
  }

  return (
    <button
      className={`flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors ${extraStyle || ""}`}
      onClick={handleClick}
    >
      <LogIn className="w-4 h-4" />
      <span>{text}</span>
    </button>
  );
};

export default ButtonSignin;

