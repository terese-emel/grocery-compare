export default function Button({
  children,
  type = "button",
  variant = "primary",
  ...props
}) {
  const styles = {
    primary: "bg-green-600 text-white hover:bg-green-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      {...props}
      className={`rounded-lg px-4 py-2 font-semibold disabled:opacity-50 ${styles[variant]}`}
    >
      {children}
    </button>
  );
}
