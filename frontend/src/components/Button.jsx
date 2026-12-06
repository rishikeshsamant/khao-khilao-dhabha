export default function Button({
    children,
    variant = "primary",
    type = "button",
    onClick,
    className = "",
}) {
    const variants = {
        primary: "btn-primary",
        secondary: "btn-secondary",
    };

    return (
    <button
      type={type}
      onClick={onClick}
      className={`${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </button>
  );
}