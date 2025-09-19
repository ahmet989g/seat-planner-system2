// Original source path: src/app/(main)/layout.tsx


export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <main className="flex-1">{children}</main>
    </div>
  );
}