interface TextFieldProps {
  label: string;
  name: string;
  type?: "text" | "email" | "tel";
  autoComplete: string;
  className: string;
}

export function TextField({ label, name, type = "text", autoComplete, className }: TextFieldProps) {
  return (
    <label className="block font-bold">
      {label}
      <input
        type={type}
        name={name}
        autoComplete={autoComplete}
        required
        className={`${className} font-medium`}
      />
    </label>
  );
}
