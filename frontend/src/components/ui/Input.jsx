export default function Input({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-medium text-gray-800">
        {label}
      </label>

      <input
        id={id}
        {...props}
        className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
      />
    </div>
  );
}
