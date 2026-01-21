export default function Container({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-4">
      <div className="mx-auto max-w-6xl">{children}</div>
    </div>
  );
}