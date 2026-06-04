function Select({ options, value, onChange, type, ...props }) {
  const baseStyle =
    "text-[1.4rem] px-4 py-2 rounded-sm bg-gray-50 font-medium shadow-sm";

  const borderStyle =
    type === "white" ? "border border-gray-100" : "border border-gray-300";

  return (
    <select
      value={value}
      onChange={onChange}
      className={`${baseStyle} ${borderStyle}`}
      {...props}
    >
      {options.map((option) => (
        <option value={option.value} key={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
export default Select