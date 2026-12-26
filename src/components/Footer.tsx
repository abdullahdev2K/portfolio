import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="py-9 text-muted">
      &copy; {new Date().getFullYear()} {site.name}
    </footer>
  );
}
