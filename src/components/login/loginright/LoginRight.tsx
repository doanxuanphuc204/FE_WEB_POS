import { useState } from "react";

import icon_maka from "@assets/icon_maka.svg";
import UserDrop from "../../Users/UserDrop";
import PinInput from "./PinInput";
import Button from "../../Common/Button";
import ForgotPinForm from "./ForgotPinForm";
import ForgotPinSuccess from "./ForgotPinSuccess";
import { useNavigate } from "react-router-dom";
import FooterLogin from "../FooterLogin";

export default function LoginRight() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"login" | "forgot" | "success">("login");
  const [pin, setPin] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState("");
  const handleKeypadClick = (num: number) => {
    const newPin = [...pin];
    const firstEmptyIndex = newPin.findIndex((p) => p === "");

    if (firstEmptyIndex !== -1) {
      newPin[firstEmptyIndex] = num.toString();
      setPin(newPin);
    }
  };
  const handleDelete = () => {
    const newPin = [...pin];
    const lastFilledIndex = newPin
      .map((p, i) => (p !== "" ? i : -1))
      .filter((i) => i !== -1)
      .pop();

    if (lastFilledIndex !== undefined) {
      newPin[lastFilledIndex] = "";
      setPin(newPin);
    }
  };
  const handleSubmit = () => {
    const enteredPin = pin.join("");

    if (enteredPin === "123456") {
      localStorage.setItem("isAuth", "true");
      navigate("/cashier");
    } else {
      alert("Sai PIN rồi!");
    }
  };
  return (
    <div className="flex w-[40%] h-full bg-gray-50 ">
      <div className="flex-1 flex items-center justify-center">
        <div className="w-120 text-center">
          {step === "login" && (
            <>
              <div className="w-10 h-10 mx-auto mb-4 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">
                <img src={icon_maka} alt="icon_maka" />
              </div>

              <h2 className="text-2xl font-semibold mb-1">Cashier Login</h2>

              <p className="text-sm text-gray-500 mb-6 whitespace-nowrap">
                Handle transactions effortlessly with the Makaryo cashier
                system.
              </p>

              <div className="mb-6">
                <UserDrop />
              </div>

              {/* PIN */}
              <div className="mb-4">
                <p className="text-sm text-gray-400 mb-3">
                  Please input your PIN to validate yourself.
                </p>
                <PinInput pin={pin} setPin={setPin} />
              </div>

              <p
                className="text-sm text-orange-500 cursor-pointer mb-6"
                onClick={() => setStep("forgot")}
              >
                Forgot PIN?
              </p>

              <div className="grid grid-cols-3 gap-y-5 gap-x-12 w-fit mx-auto mb-8 text-lg font-medium">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0].map((item, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      typeof item === "number" && handleKeypadClick(item)
                    }
                  >
                    {item}
                  </button>
                ))}

                <button onClick={handleDelete} className="w-10 h-10">
                  ⌫
                </button>
              </div>

              <Button onClick={handleSubmit} className="w-full">
                Start Shift
              </Button>

              <FooterLogin />
            </>
          )}

          {step === "forgot" && (
            <ForgotPinForm setStep={setStep} setEmail={setEmail} />
          )}

          {step === "success" && (
            <ForgotPinSuccess email={email} setStep={setStep} />
          )}
        </div>
      </div>
    </div>
  );
}
