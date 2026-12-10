import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Input from "../../../components/common/Input";

const PasswordInput = ({ label = "Password", ...props }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        label={label}
        type={visible ? "text" : "password"}
        className={`pr-11 ${props.className ?? ""}`}
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-3 top-[38px] rounded p-1 text-slate-400 hover:text-slate-700"
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
};

export default PasswordInput;
