import { Input } from "@heroui/react";

const INPUT =
  "bg-zinc-800 border-zinc-700 placeholder-zinc-500 focus:ring-2 focus:ring-zinc-600 focus:border-zinc-600 px-4 py-3 rounded-md";

const AuthField = ({ id, label, textColor = "text-white", labelAside, ...inputProps }) => (
  <div>
    <div className={`flex items-center mb-1 ${labelAside ? "justify-between" : ""}`}>
      <label htmlFor={id} className="block text-sm font-medium text-zinc-200">
        {label}
      </label>
      {labelAside}
    </div>
    <Input id={id} required className={`${INPUT} ${textColor}`} {...inputProps} />
  </div>
);

export default AuthField;
