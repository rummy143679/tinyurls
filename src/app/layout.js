import './globals.css';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';


export const metadata = {
  title: 'TinyLink URL Shortener',
  description: 'Shorten URLs, track clicks, and manage links using TinyLink',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col text-gray-900 antialiased font-sans 
        bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100"
      >
        <Header className="sticky top-0 z-50 shadow-md bg-white" />

        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white bg-opacity-90 rounded-lg shadow-lg">
          {children}
        </main>
        <Footer className="bg-gray-100 text-center text-gray-600 text-sm py-4 mt-12" />
      </body>
    </html>
  );
}
