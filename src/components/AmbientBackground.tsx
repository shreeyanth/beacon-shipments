const AmbientBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    <div
      className="ambient-blob w-[500px] h-[500px] -top-40 -left-40"
      style={{ background: "hsl(var(--blob-1))" }}
    />
    <div
      className="ambient-blob w-[400px] h-[400px] top-1/3 -right-32"
      style={{ background: "hsl(var(--blob-2))", animationDelay: "-7s" }}
    />
    <div
      className="ambient-blob w-[350px] h-[350px] -bottom-20 left-1/3"
      style={{ background: "hsl(var(--blob-3))", animationDelay: "-14s" }}
    />
  </div>
);

export default AmbientBackground;
