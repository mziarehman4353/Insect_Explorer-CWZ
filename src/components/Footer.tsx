export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 text-center py-4 mt-12">
      <p className="text-sm text-gray-600">
        © {new Date().getFullYear()} All rights reserved ·{" "}
        <a
          href="https://codewithzia.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline font-medium"
        >
          CWZ | CodeWithZia
        </a>{" "}
      </p>
    </footer>
  );
}
