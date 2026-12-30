import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-green-600">
          Grocery Compare
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/products"
            className="rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-green-50 sm:px-4 sm:text-base"
          >
            Products
          </Link>

          <Link
            href="/add-product"
            className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white hover:bg-green-700 sm:px-4 sm:text-base"
          >
            Add product
          </Link>
        </div>
      </nav>
    </header>
  );
}
