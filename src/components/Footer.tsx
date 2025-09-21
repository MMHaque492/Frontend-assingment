// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-8 mt-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-bold">E-Comm</h4>
          <p className="text-sm mt-2">Lorem ipsum dolor sit amet...</p>
        </div>
        <div>
          <h4 className="font-bold">Information</h4>
          <ul className="text-sm mt-2 space-y-1">
            <li><Link href="#">About Us</Link></li>
            <li><Link href="#">Information</Link></li>
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Terms & Conditions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">Service</h4>
          <ul className="text-sm mt-2 space-y-1">
            <li><Link href="#">About Us</Link></li>
            <li><Link href="#">Information</Link></li>
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Terms & Conditions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">My Account</h4>
          <ul className="text-sm mt-2 space-y-1">
            <li><Link href="#">About Us</Link></li>
            <li><Link href="#">Information</Link></li>
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}