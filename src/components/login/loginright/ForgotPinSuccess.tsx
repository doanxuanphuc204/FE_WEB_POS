import { Mail } from "lucide-react";
import FooterLogin from "../FooterLogin";
type ForgotPinSuccessProps = {
  email: string;
  setStep: (email: string) => void;
};
export default function ForgotPinSuccess({
  email,
  setStep,
}: ForgotPinSuccessProps) {
  return (
    <div className="flex flex-col justify-between h-full mt-60">
      <div className="flex flex-1 items-center text-left justify-start">
        <div className="w-full max-w-md px-6">
          <div className="flex justify-start mb-6">
            <Mail size={35} className="text-gray-600" />
          </div>

          <h2 className="text-xl font-bold">Forgot PIN</h2>

          <p className="text-gray-400 text-sm mt-2">
            We sent a PIN to{" "}
            <span className="text-black font-medium">{email}</span>
          </p>

          <p className="text-sm text-gray-400 mt-6">
            Didn’t receive the email?{" "}
            <span className="text-orange-500 font-medium cursor-pointer hover:underline">
              Resend
            </span>
          </p>

          <p
            onClick={() => setStep("login")}
            className="text-center text-sm text-gray-500 mt-6 cursor-pointer hover:underline mb-45"
          >
            Back to login
          </p>
        </div>
      </div>

      <FooterLogin />
    </div>
  );
}
