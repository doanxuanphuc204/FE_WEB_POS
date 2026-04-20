import LoginRight from "../components/login/loginright/LoginRight";
import LeftBanner from "../components/login/loginleft/LeftBanner";

export default function LoginPage() {
  return (
    <>
      <div className="flex gap-10 m-5 ">
        <LeftBanner />
        <LoginRight />
      </div>
    </>
  );
}
