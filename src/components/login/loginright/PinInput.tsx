type PinInputProps = {
  pin: string[];
  setPin: (pin: string[]) => void;
};

export default function PinInput({ pin, setPin }: PinInputProps) {
  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    if (value && index < pin.length - 1) {
      const next = document.getElementById(
        `pin-${index + 1}`,
      ) as HTMLInputElement | null;
      next?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      const prev = document.getElementById(
        `pin-${index - 1}`,
      ) as HTMLInputElement | null;
      prev?.focus();
    }
  };

  return (
    <div className="flex justify-center gap-3 mt-4">
      {pin.map((item, index) => (
        <input
          key={index}
          id={`pin-${index}`} 
          value={item}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          maxLength={1}
          className="w-12 h-12 text-center border rounded-lg text-lg font-semibold"
        />
      ))}
    </div>
  );
}
