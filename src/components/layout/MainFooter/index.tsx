// Original source path: src/components/layout/MainFooter/index.tsx
export function MainFooter() {
  return (
    <footer className="bg-primary py-1">
      <div className="container mx-auto px-4">
        <p className="text-center text-white text-sm">
          © {new Date().getFullYear()} StagePlanner.io
        </p>
      </div>
    </footer>
  );
}