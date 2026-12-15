import { useState, useEffect, useMemo, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Link } from '@/components/Link';
import { stripSlash } from '@/lib/urls';
import { Menu, X, ChevronDown, Search, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo-borotec.webp';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { getProductPath } from '@/lib/productLines';
import { useProductLines, groupLinesBySection } from '@/hooks/useProductLines';
import { ICON_MAP } from '@/lib/iconMap';
import { useHiddenPages } from '@/hooks/usePageSeo';

type DbProduct = { id: string; name: string; category: string; image_url: string | null };
type DbPostHit = { id: string; title: string; excerpt: string; category: string; image: string };

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [dbProducts, setDbProducts] = useState<DbProduct[]>([]);
  const [dbPosts, setDbPosts] = useState<DbPostHit[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { lines } = useProductLines();
  const sections = groupLinesBySection(lines);

  // Busca produtos no Supabase quando o usuário digita
  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2 || !isSupabaseConfigured) { setDbProducts([]); setDbPosts([]); return; }
    // Vírgula, parênteses e % quebram o filtro .or() do PostgREST.
    const term = q.replace(/[,()%*]/g, ' ').trim();
    supabase
      .from('blog_posts')
      .select('id, title, excerpt, category, image')
      .eq('active', true)
      .or(`title.ilike.%${term}%,excerpt.ilike.%${term}%,category.ilike.%${term}%`)
      .order('date', { ascending: false })
      .limit(3)
      .then(({ data }) => setDbPosts(data ?? []));
    supabase
      .from('products')
      .select('id, name, category, image_url')
      .eq('active', true)
      .ilike('name', `%${q}%`)
      .limit(4)
      .then(({ data }) => setDbProducts(data ?? []));
  }, [searchQuery]);

  const searchResults = useMemo(
    () => ({ posts: searchQuery.trim().length < 2 ? [] : dbPosts }),
    [searchQuery, dbPosts],
  );

  const hasResults = dbProducts.length > 0 || searchResults.posts.length > 0;
  const showDropdown = searchQuery.trim().length >= 2;

  const clearSearch = () => setSearchQuery('');

  const handleResultClick = () => {
    clearSearch();
    setIsMenuOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/busca?q=${encodeURIComponent(searchQuery.trim())}`);
      clearSearch();
      setIsMenuOpen(false);
    }
  };

  // Fecha dropdown ao clicar fora
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        clearSearch();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const hiddenPages = useHiddenPages();
  const trailingLinks = [
    { label: 'Aplicações', path: '/aplicacoes' },
    { label: 'Blog', path: '/blog' },
    { label: 'Sobre', path: '/sobre' },
    { label: 'Contato', path: '/contato' },
  ].filter((l) => !hiddenPages.has(l.path));

  const currentPath = stripSlash(location.pathname);
  const isActive = (path: string) => currentPath === path;
  const isSectionActive = (slug: string) =>
    currentPath === `/${slug}` || sections.find(s => s.slug === slug)?.lines.some(l => currentPath.startsWith(l.path));

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || location.pathname !== '/'
          ? 'bg-charcoal/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between gap-6 h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center shrink-0">
              <img src={logo} alt="BOROTEC Industrial" className="h-16 md:h-20 w-auto object-contain" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-5 2xl:gap-7">
              <Link
                to="/"
                className={`font-body text-sm font-medium whitespace-nowrap transition-all duration-300 hover:text-accent ${
                  isActive('/') ? 'text-accent' : 'text-primary-foreground/90'
                }`}
              >
                Início
              </Link>

              {/* Um mega-menu por seção do menu (Boroscópios, Termografia, ...) */}
              {sections.map((section) => (
                <div
                  key={section.slug}
                  className="relative"
                  onMouseEnter={() => setOpenSection(section.slug)}
                  onMouseLeave={() => setOpenSection(null)}
                >
                  <Link
                    to={`/${section.slug}`}
                    className={`font-body text-sm font-medium whitespace-nowrap transition-all duration-300 hover:text-accent flex items-center gap-1 ${
                      isSectionActive(section.slug) ? 'text-accent' : 'text-primary-foreground/90'
                    }`}
                  >
                    {section.name}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openSection === section.slug ? 'rotate-180' : ''}`} />
                  </Link>
                  {openSection === section.slug && (
                    <div className="absolute top-full left-0 pt-2 w-[440px] z-50">
                      <div className="bg-charcoal border border-border/50 rounded-xl shadow-2xl overflow-hidden">
                        <div className="px-4 py-2.5 border-b border-border/30">
                          <p className="text-xs uppercase tracking-widest text-cyan font-semibold font-body">O que você precisa inspecionar?</p>
                        </div>
                        <div className="py-1">
                          {section.lines.map((line) => {
                            const Icon = ICON_MAP[line.icon_name] ?? Wrench;
                            return (
                              <Link
                                key={line.path}
                                to={line.path}
                                className="flex items-center gap-3 px-4 py-3 hover:bg-cyan/5 transition-colors group"
                              >
                                <div className="w-8 h-8 rounded-lg bg-cyan/10 flex items-center justify-center shrink-0 text-cyan group-hover:bg-cyan/20 transition-colors">
                                  <Icon className="w-4 h-4" aria-hidden="true" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-0.5">
                                    <span className="text-sm font-semibold text-primary-foreground group-hover:text-cyan transition-colors font-heading leading-tight">
                                      {line.name}
                                    </span>
                                    <span className="text-[10px] font-medium px-1.5 py-0.5 bg-accent/20 text-accent rounded font-body whitespace-nowrap">
                                      {line.badge}
                                    </span>
                                  </div>
                                  <p className="text-xs text-primary-foreground/50 font-body leading-relaxed">
                                    {line.menu_description || line.card_description}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="border-t border-border/30 px-4 py-2.5">
                          <Link to={`/${section.slug}`} className="text-xs text-cyan hover:text-cyan/70 font-body font-medium transition-colors">
                            Ver todas as linhas de {section.name} →
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {trailingLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-body text-sm font-medium whitespace-nowrap transition-all duration-300 hover:text-accent ${
                    isActive(link.path) ? 'text-accent' : 'text-primary-foreground/90'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA & Cart */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Desktop Search */}
              <div className="hidden xl:block relative" ref={searchRef}>
                <form onSubmit={handleSearchSubmit}>
                  <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3 py-2 w-44 focus-within:w-56 2xl:w-52 2xl:focus-within:w-64 focus-within:border-cyan/50 focus-within:bg-white/15 transition-all duration-300 backdrop-blur-sm">
                    <Search className="w-4 h-4 text-cyan shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar no site..."
                      className="bg-transparent text-sm text-primary-foreground placeholder:text-white/50 focus:outline-none font-body w-full"
                    />
                    {searchQuery && (
                      <button type="button" onClick={clearSearch} className="text-white/40 hover:text-white/70 transition-colors shrink-0">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </form>

                {/* Dropdown de resultados */}
                {showDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-80 bg-charcoal border border-border/50 rounded-2xl shadow-2xl overflow-hidden z-50">
                    {/* Header do dropdown */}
                    <div className="px-4 py-2.5 border-b border-border/30 flex items-center justify-between">
                      <p className="text-[10px] uppercase tracking-widest text-cyan font-semibold font-body">Resultados</p>
                      <button onClick={clearSearch} className="text-primary-foreground/30 hover:text-primary-foreground/60 transition-colors">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {!hasResults ? (
                      <div className="px-4 py-6 text-center">
                        <Search className="w-8 h-8 text-primary-foreground/20 mx-auto mb-2" />
                        <p className="text-xs text-primary-foreground/50 font-body">
                          Nenhum resultado para <span className="text-primary-foreground/80 font-medium">"{searchQuery}"</span>
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Produtos do Supabase */}
                        {dbProducts.length > 0 && (
                          <div>
                            <p className="px-4 py-2 text-[10px] text-primary-foreground/40 uppercase tracking-wide font-body border-b border-border/20">Produtos</p>
                            {dbProducts.map((p) => {
                              const base = lines.find((l) => l.category === p.category)?.path ?? '/boroscopios';
                              return (
                                <Link
                                  key={p.id}
                                  to={`${base}/${p.id}`}
                                  onClick={handleResultClick}
                                  className="flex items-center gap-3 px-4 py-3 hover:bg-primary-foreground/8 transition-colors group"
                                >
                                  {p.image_url ? (
                                    <img src={p.image_url} alt={p.name} className="w-9 h-9 object-cover rounded-lg flex-shrink-0" />
                                  ) : (
                                    <div className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex-shrink-0" />
                                  )}
                                  <div className="min-w-0">
                                    <p className="text-xs font-heading font-semibold text-primary-foreground group-hover:text-cyan transition-colors line-clamp-1">{p.name}</p>
                                    <p className="text-[10px] text-accent/70 font-body mt-0.5">{p.category}</p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                        {/* Posts do blog */}
                        {searchResults.posts.length > 0 && (
                          <div className={dbProducts.length > 0 ? 'border-t border-border/20' : ''}>
                            <p className="px-4 py-2 text-[10px] text-primary-foreground/40 uppercase tracking-wide font-body border-b border-border/20">Blog</p>
                            {searchResults.posts.map((p) => (
                              <Link
                                key={p.id}
                                to={`/blog/${p.id}`}
                                onClick={handleResultClick}
                                className="flex items-center gap-3 px-4 py-3 hover:bg-primary-foreground/8 transition-colors group"
                              >
                                <img src={p.image} alt={p.title} className="w-9 h-9 object-cover rounded-lg flex-shrink-0" />
                                <div className="min-w-0">
                                  <p className="text-xs font-heading font-semibold text-primary-foreground group-hover:text-cyan transition-colors line-clamp-1">{p.title}</p>
                                  <p className="text-[10px] text-cyan/60 font-body mt-0.5">{p.category}</p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        )}
                        <div className="border-t border-border/30 px-4 py-2.5">
                          <button onClick={handleSearchSubmit as unknown as React.MouseEventHandler} className="text-xs text-cyan hover:text-cyan/80 font-body font-medium transition-colors">
                            Ver todos os resultados →
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>

              <Button variant="cta" className="hidden md:flex xl:hidden min-[1340px]:flex" asChild>
                <Link to="/contato">Solicite um Orçamento</Link>
              </Button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="xl:hidden p-2 text-primary-foreground"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="xl:hidden pb-6 animate-fade-in bg-charcoal/95 backdrop-blur-md -mx-4 px-4 rounded-b-2xl">
              <div className="flex flex-col gap-4 pt-4">
                <Link
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className={`font-body text-lg font-medium transition-colors hover:text-accent ${
                    isActive('/') ? 'text-accent' : 'text-primary-foreground'
                  }`}
                >
                  Início
                </Link>

                {/* Uma seção colapsável por item de menu */}
                {sections.map((section) => (
                  <div key={section.slug}>
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/${section.slug}`}
                        onClick={() => setIsMenuOpen(false)}
                        className="font-body text-lg font-medium transition-colors hover:text-accent text-primary-foreground"
                      >
                        {section.name}
                      </Link>
                      <button
                        onClick={() => setOpenMobileSection(openMobileSection === section.slug ? null : section.slug)}
                        className="p-1 text-primary-foreground/60 hover:text-accent transition-colors"
                        aria-label={`Expandir ${section.name}`}
                      >
                        <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${openMobileSection === section.slug ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    {openMobileSection === section.slug && (
                      <div className="ml-4 mt-2 flex flex-col gap-2 border-l-2 border-cyan/30 pl-4">
                        {section.lines.map((line) => (
                          <Link
                            key={line.path}
                            to={line.path}
                            onClick={() => { setIsMenuOpen(false); setOpenMobileSection(null); }}
                            className="text-sm text-primary-foreground/80 hover:text-cyan transition-colors py-1"
                          >
                            {line.name}
                            <span className="ml-1.5 text-[10px] text-accent font-medium">{line.badge}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {trailingLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`font-body text-lg font-medium transition-colors hover:text-accent ${
                      isActive(link.path) ? 'text-accent' : 'text-primary-foreground'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Mobile Search */}
                <div>
                  <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar produtos ou blog..."
                      className="flex-1 px-4 py-2.5 text-sm bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-cyan/50 transition-colors"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-cyan text-charcoal rounded-lg hover:bg-cyan/90 transition-colors"
                    >
                      <Search className="w-4 h-4" />
                    </button>
                  </form>

                  {/* Resultados mobile */}
                  {showDropdown && (
                    <div className="mt-2 bg-charcoal/80 border border-primary-foreground/20 rounded-xl overflow-hidden">
                      {!hasResults ? (
                        <p className="px-4 py-3 text-xs text-primary-foreground/50 text-center font-body">
                          Nenhum resultado para <span className="text-primary-foreground/80 font-medium">"{searchQuery}"</span>
                        </p>
                      ) : (
                        <>
                          {dbProducts.length > 0 && (
                            <div>
                              <p className="px-4 py-1.5 text-[10px] text-primary-foreground/40 uppercase tracking-wide bg-primary-foreground/5 font-body">Produtos</p>
                              {dbProducts.map((p) => (
                                <Link
                                  key={p.id}
                                  to={getProductPath(lines, p.category, p.id)}
                                  onClick={handleResultClick}
                                  className="flex items-center gap-3 px-4 py-2 hover:bg-primary-foreground/10 transition-colors"
                                >
                                  {p.image_url ? (
                                    <img src={p.image_url} alt={p.name} className="w-8 h-8 object-cover rounded flex-shrink-0" />
                                  ) : (
                                    <div className="w-8 h-8 rounded bg-primary-foreground/10 flex-shrink-0" />
                                  )}
                                  <p className="text-xs font-heading font-semibold text-primary-foreground line-clamp-1">{p.name}</p>
                                </Link>
                              ))}
                            </div>
                          )}
                          {searchResults.posts.length > 0 && (
                            <div className={dbProducts.length > 0 ? 'border-t border-primary-foreground/10' : ''}>
                              <p className="px-4 py-1.5 text-[10px] text-primary-foreground/40 uppercase tracking-wide bg-primary-foreground/5 font-body">Blog</p>
                              {searchResults.posts.map((p) => (
                                <Link
                                  key={p.id}
                                  to={`/blog/${p.id}`}
                                  onClick={handleResultClick}
                                  className="flex items-center gap-3 px-4 py-2 hover:bg-primary-foreground/10 transition-colors"
                                >
                                  <img src={p.image} alt={p.title} className="w-8 h-8 object-cover rounded flex-shrink-0" />
                                  <p className="text-xs font-heading font-semibold text-primary-foreground line-clamp-1">{p.title}</p>
                                </Link>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>

                <Button variant="cta" className="mt-2" asChild>
                  <Link to="/contato" onClick={() => setIsMenuOpen(false)}>
                    Solicite um Orçamento
                  </Link>
                </Button>
              </div>
            </nav>
          )}
        </div>
      </header>

    </>
  );
};

export default Header;
