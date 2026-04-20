import { LockKeyhole } from "lucide-react";
import FooterLogin from "../FooterLogin";
import { useState } from "react";
import Button from "../../Common/Button";
type ForgotPinFormProps = {
  setStep: (step: string) => void;
  setEmail: (email: string) => void;
};
export default function ForgotPinForm({
  setStep,
  setEmail,
}: ForgotPinFormProps) {
  const [emailInput, setEmailInput] = useState("");

  const handleSend = () => {
    if (!emailInput) return;

    setEmail(emailInput);
    setStep("success");
  };
  return (
    <div className="flex flex-col justify-between h-full mt-45">
      <div className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-md px-6">
          <div className="flex justify-start mb-6">
            <LockKeyhole size={35} className="text-gray-600" />
          </div>

          <h2 className="text-xl  text-left font-bold">Forgot PIN</h2>

          <p className="text-gray-400 text-sm mt-2 text-left">
            Enter your email to receive your PIN.
          </p>

          <div className="mt-6 text-left">
            <label className="text-sm font-bold ">Email</label>
            <input
              type="email"
              placeholder="Enter your email address"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full mt-2 border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
            />

            <Button
              onClick={handleSend}
              className="w-full bg-orange-500 hover:bg-orange-600 transition text-white py-3 rounded-lg mt-5"
            >
              Send
            </Button>
          </div>

          <p
            onClick={() => setStep("login")}
            className="text-center text-sm text-gray-500 mt-6 cursor-pointer hover:underline mb-25"
          >
            Back to login
          </p>
        </div>
      </div>

      <FooterLogin />
    </div>
  );
}
