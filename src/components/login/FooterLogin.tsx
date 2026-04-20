import { Dot } from "lucide-react";

export default function FooterLogin() {
  return (
    <div className="text-xs text-gray-400 mt-6 flex items-center gap-3 whitespace-nowrap justify-between  ">
      <p>©2025 Makaryo Inc. All rights reserved.</p>
      <p className="flex items-center">
        Privacy <Dot style={{ margin: "3px -8px" }} size={25} /> Policy Terms &
        Conditions
      </p>
    </div>
  );
}
