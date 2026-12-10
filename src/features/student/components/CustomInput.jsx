const CustomInput = ({ value, onChange, placeholder = "Enter custom input here..." }) => (
  <div>
    <label className="mb-2 block text-sm font-medium text-slate-700">Custom input</label>
    <textarea
      value={value}
      onChange={(event) => onChange?.(event.target.value)}
      placeholder={placeholder}
      rows={5}
      spellCheck={false}
      className="w-full resize-y rounded-lg border border-slate-300 bg-slate-950 p-3 font-mono text-sm leading-6 text-slate-100 outline-none placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
    />
  </div>
);

export default CustomInput;
