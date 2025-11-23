export default function Footer() {
  return (
    <footer className="bg-white shadow-inner mt-12 py-6 text-center text-sm text-gray-500 select-none">
      &copy; {new Date().getFullYear()} TinyLink. All rights reserved.
    </footer>
  )
}