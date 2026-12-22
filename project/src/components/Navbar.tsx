import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '@/lib/router';
import { Logo } from '@/components/Logo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Objectives', to: '/objectives' },
  { label: 'Journey', to: '/journey' },
  { label: 'Security Lab', to: '/lab' },
  { label: 'Technologies', to: '/technologies' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Documentation', to: '/documentation' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [path]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <Link to="/"><Logo size={34} /></Link>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link ${path === item.to ? 'text-white' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          className="lg:hidden text-slate-300 hover:text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden glass-strong border-t border-white/5">
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  path === item.to
                    ? 'text-white bg-cyber-violet/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
