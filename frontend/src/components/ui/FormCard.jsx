export default function FormCard({ title, children }) {
  return (
    <section className="rounded-xl border bg-white p-6 shadow-sm">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">{title}</h1>
      {children}
    </section>
  );
}
