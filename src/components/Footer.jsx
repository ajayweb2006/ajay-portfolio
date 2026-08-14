export default function Footer() {
  return (
    <footer className="border-t border-slate-800 px-6 py-8">

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-slate-500 md:flex-row">

        <p>
          © {new Date().getFullYear()} Ajay M A. All rights reserved.
        </p>

        <p>
          Computer Science & Engineering Student | Web Developer
        </p>

      </div>

    </footer>
  );
}