export default function SiteFooter({ name }: { name: string }) {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-stroke pt-6 font-mono text-xs text-muted">
      <span>
        © {new Date().getFullYear()} {name}.
      </span>
      <div className="flex items-center gap-4">
        <a href="#top" className="hover:text-ink">
          Back to top ↑
        </a>
        <a href="/admin/login" className="hover:text-ink">
          Admin
        </a>
      </div>
    </footer>
  );
}
