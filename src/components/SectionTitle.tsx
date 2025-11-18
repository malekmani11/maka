export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <header className="mb-6">
      <h2 className="text-xl md:text-2xl font-semibold">{children}</h2>
      <div className="mt-2 h-[2px] w-16 bg-black/80" />
    </header>
  );
}
