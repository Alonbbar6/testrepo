export default function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-primary/15 text-primary ${className}`}
    >
      {children}
    </span>
  );
}
