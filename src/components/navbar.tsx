// components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          E-Comm
        </Link>
        <div className="space-x-4">
          <Link href="#">Home</Link>
          <Link href="#">Bag</Link>
          <Link href="#">Sneakers</Link>
          <Link href="#">Belt</Link>
          <Link href="#">Contact</Link>
        </div>
        <div>
          {/* Icons and search bar */}
        </div>
      </div>
    </nav>
  );
}