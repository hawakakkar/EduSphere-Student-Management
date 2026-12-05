import React, { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";

export default function PasswordInput() {
  const [password, setpassword] = useState("");
  const [confirmpassword, setconfirmpassword] = useState("");

  return (
    <div className="flex w-full flex-col gap-2">
      {/* Password */}
      <div className="relative mx-auto flex h-[40px] w-full items-center rounded-full border border-white/80 bg-white/45 shadow-[0_3px_12px_rgba(31,38,135,0.07)] backdrop-blur-xl transition-all focus-within:border-blue-400 focus-within:bg-white/75 focus-within:ring-2 focus-within:ring-blue-100">
        <Lock size={17} className="absolute left-5 text-[#082050]" />

        <input
          type="password"
          placeholder="Password"
          onChange={(event) => {
            setpassword(event.target.value);
          }}
          className="h-full w-full rounded-full bg-transparent pl-12 pr-12 text-[13px] font-medium text-[#082050] outline-none placeholder:text-slate-500 focus:placeholder:text-transparent"
        />

        <Eye
          size={18}
          className="absolute right-5 cursor-pointer text-[#082050]"
        />
      </div>

      {/* Confirm Password */}
      <div className="relative mx-auto flex h-[40px] w-full items-center rounded-full border border-white/80 bg-white/45 shadow-[0_3px_12px_rgba(31,38,135,0.07)] backdrop-blur-xl transition-all focus-within:border-blue-400 focus-within:bg-white/75 focus-within:ring-2 focus-within:ring-blue-100">
        <Lock size={17} className="absolute left-5 text-[#082050]" />

        <input
          type="password"
          placeholder="Confirm Password"
          onChange={(event) => {
            setconfirmpassword(event.target.value);
          }}
          className="h-full w-full rounded-full bg-transparent pl-12 pr-12 text-[13px] font-medium text-[#082050] outline-none placeholder:text-slate-500 focus:placeholder:text-transparent"
        />

        <Eye
          size={18}
          className="absolute right-5 cursor-pointer text-[#082050]"
        />
      </div>

      {/* Password Validation */}
      {confirmpassword !== "" && password !== confirmpassword && (
        <p className="mx-auto w-full text-[10px] font-semibold text-red-500">
          Password does not match!
        </p>
      )}
    </div>
  );
}
