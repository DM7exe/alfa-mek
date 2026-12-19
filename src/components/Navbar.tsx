import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Calculator,
  Menu,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Store,
  Truck,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';
import { SITE } from '../data/site';

export const Navbar: React.FC = () => {
  const { lang, toggleLang, cartCount, setCartDrawerOpen, openQuoteWithSubject } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // The bar gets a little smaller once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isAr = lang === 'ar';

  const navLinks: {
    label: string;
    to?: string;
    quote?: boolean;
    accent?: boolean;
    exact?: boolean;
    icon?: boolean;
  }[] = [
    { label: isAr ? 'الرئيسية' : 'Accueil', to: '/', exact: true },
    { label: isAr ? 'منتجاتنا' : 'Nos produits', to: '/boutique' },
    { label: isAr ? 'من نحن' : 'À propos', to: '/a-propos' },
    { label: isAr ? 'تتبع الطلب' : 'Suivre ma commande', to: '/suivi' },
    { label: isAr ? 'طلب عرض سعر' : 'Demande de devis', quote: true },
    { label: isAr ? 'اتصل بنا' : 'Contact', to: '/contact', accent: true },
    { label: isAr ? 'حاسبة الطفايات' : 'Simulateur', to: '/simulateur', icon: true },
  ];

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <header
      className={`sticky top-0 z-40 bg-white border-b border-gray-200 no-print transition-shadow ${
        scrolled ? 'shadow-md' : 'shadow-xs'
      }`}
    >
      {/* Top Trust Strip */}
      <div className="bg-[#141617] text-gray-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              {isAr ? 'طفايات مطابقة للمعايير المغربية — NM 21.9.013-015' : 'Extincteurs conformes aux normes NM 21.9.013-015'}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#fe3106]" />
              {isAr ? 'التوصيل إلى جميع مدن المغرب' : 'Livraison partout au Maroc'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#fe3106]" />
              <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => openQuoteWithSubject(isAr ? 'طلب عرض سعر سريع' : 'Devis Gratuit Express')}
              className="hidden md:inline-block text-[#fe3106] hover:text-white font-semibold transition-colors cursor-pointer"
            >
              {isAr ? 'طلب عرض سعر' : 'Devis Gratuit'}
            </button>
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors cursor-pointer"
              title={isAr ? 'Passer en Français' : 'التحويل إلى العربية'}
            >
              <span>{isAr ? '🇫🇷 FR' : '🇲🇦 AR'}</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4">
        <div
          className={`flex items-center justify-between gap-3 transition-[height] duration-300 ${
            scrolled ? 'h-14 lg:h-16' : 'h-16 lg:h-18'
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0 group">
            <span className="group-hover:scale-[1.03] transition-transform">
              <BrandLogo
                className={`transition-[height] duration-300 ${scrolled ? 'h-9 sm:h-11' : 'h-11 sm:h-14'}`}
              />
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-1">
            {navLinks.map((link) =>
              link.quote ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() =>
                    openQuoteWithSubject(isAr ? 'طلب عرض سعر' : 'Demande de devis')
                  }
                  className="px-3 py-2 text-[12px] font-bold uppercase tracking-wide text-[#212326] hover:text-[#fe3106] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.to || '/'}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-[12px] font-bold uppercase tracking-wide transition-colors ${
                    link.icon
                      ? 'text-[#0f2342] hover:text-[#fe3106]'
                      : link.accent
                        ? 'text-[#fe3106] border-b-2 border-[#fe3106]'
                        : isActive(link.to || '/', link.exact)
                          ? 'text-[#fe3106]'
                          : 'text-[#212326] hover:text-[#fe3106]'
                  }`}
                >
                  {link.icon && <Calculator className="w-4 h-4 text-[#fe3106]" />}
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Right CTAs */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Panier"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 hover:border-[#fe3106] text-[#141617] hover:text-[#fe3106] transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -end-1.5 min-w-5 h-5 px-1 rounded-full bg-[#fe3106] text-white text-[11px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              to="/boutique"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#fe3106] hover:bg-[#e02401] text-white text-sm font-bold shadow-sm transition-colors"
            >
              <Store className="w-4 h-4" />
              <span className="hidden sm:inline">{isAr ? 'المتجر' : 'BOUTIQUE'}</span>
            </Link>

            <Link
              to="/login"
              aria-label={isAr ? 'دخول' : 'Connexion'}
              title={isAr ? 'دخول' : 'Connexion'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#f2f2f2] hover:bg-gray-200 text-[#141617] transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200 text-gray-700 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) =>
            link.quote ? (
              <button
                key={link.label}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuoteWithSubject(isAr ? 'طلب عرض سعر' : 'Demande de devis');
                }}
                className="block w-full text-start text-sm font-bold uppercase tracking-wide text-[#212326] hover:text-[#fe3106] py-2.5 border-b border-gray-100 cursor-pointer"
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                to={link.to || '/'}
                onClick={() => setMobileOpen(false)}
                className={`block text-sm font-bold uppercase tracking-wide py-2.5 border-b border-gray-100 ${
                  link.accent ? 'text-[#fe3106]' : 'text-[#212326] hover:text-[#fe3106]'
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      )}
    </header>
  );
};
