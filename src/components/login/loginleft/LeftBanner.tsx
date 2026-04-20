import icon_maka from "@assets/icon_maka.svg";
import avatar from "@assets/avata.png";
import avatar2 from "@assets/avata2.webp";
export default function LeftBanner() {
  return (
    <div className="relative w-[60%] h-full bg-[#FF4D0D] text-white overflow-hidden flex flex-col justify-between p-12 rounded-2xl">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-2xl translate-x-1/3 translate-y-1/3"></div>

      <div className="z-10">
        <h1 className="text-5xl font-semibold leading-tight">
          Transform Your <br />
          Business with <br />
          <div className="flex items-center gap-2 ">
            <img src={icon_maka} alt="" />
            <span className="font-bold">Makaryo</span>
          </div>
        </h1>
      </div>

      <div className="relative z-10 flex justify-center mt-10 mb-30">
        <img
          src={avatar}
          className="w-[300px] h-[200px] mr-70  object-cover rounded-2xl shadow-lg"
        />

        <img
          src={avatar2}
          className="absolute mt-28 ml-35 w-[240px]   rounded-xl shadow-2xl border border-white/20"
        />
      </div>

      {/* FOOTER TEXT */}
      <p className="text-sm opacity-90 z-10 text-center">
        Your journey to faster transactions and smoother operations starts here.
      </p>
    </div>
  );
}
