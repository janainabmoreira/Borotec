import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { useGclidCapture } from "@/hooks/useGclidCapture";
import { usePageView } from "@/hooks/usePageView";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import Index from "./pages/Index";
import CategoryIndex from "./pages/CategoryIndex";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Search from "./pages/Search";
import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";
import AdminProductForm from "./pages/AdminProductForm";
import AdminBlogForm from "./pages/AdminBlogForm";
import AdminLineForm from "./pages/AdminLineForm";
import SlugRouter from "./pages/SlugRouter";
import SectorPage from "./pages/SectorPage";
import Applications from "./pages/Applications";
import { SANEAMENTO } from "@/content/setores/saneamento";
import { supabase } from "@/lib/supabase";

const queryClient = new QueryClient();

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

const GTMRouteTracker = () => {
  const location = useLocation();
  useGclidCapture();
  usePageView();

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "virtualPageView",
      page: location.pathname + location.search,
    });
  }, [location]);

  if (location.pathname.startsWith('/admin')) return null;

  return <WhatsAppFloatingButton />;
};

type AuthStatus = 'loading' | 'auth' | 'unauth';

const RequireAuth = ({ children }: { children: React.ReactNode }) => {
  const [status, setStatus] = useState<AuthStatus>('loading');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setStatus(data.session ? 'auth' : 'unauth');
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setStatus(session ? 'auth' : 'unauth');
    });
    return () => subscription.unsubscribe();
  }, []);

  if (status === 'loading') return null;
  if (status === 'unauth') return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
};

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <GTMRouteTracker />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/boroscopios" element={<CategoryIndex sectionSlug="boroscopios" />} />
            <Route path="/categorias" element={<Navigate to="/boroscopios" replace />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:postId" element={<BlogPost />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="/privacidade" element={<PrivacyPolicy />} />
            <Route path="/busca" element={<Search />} />
            <Route path="/aplicacoes" element={<Applications />} />
            <Route path={SANEAMENTO.path} element={<SectorPage content={SANEAMENTO} />} />

            {/* /produtos/* e /tubulacoes/* foram desativados (410 no .htaccess);
                todo produto vive em /<linha>/<produto>/. */}

            {/* Admin */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/produtos/novo" element={<RequireAuth><AdminProductForm /></RequireAuth>} />
            <Route path="/admin/produtos/:productId/editar" element={<RequireAuth><AdminProductForm /></RequireAuth>} />
            <Route path="/admin/blog/novo" element={<RequireAuth><AdminBlogForm /></RequireAuth>} />
            <Route path="/admin/blog/:postId/editar" element={<RequireAuth><AdminBlogForm /></RequireAuth>} />
            <Route path="/admin/linhas/nova" element={<RequireAuth><AdminLineForm /></RequireAuth>} />
            <Route path="/admin/linhas/:id/editar" element={<RequireAuth><AdminLineForm /></RequireAuth>} />
            <Route path="/admin" element={<RequireAuth><Admin /></RequireAuth>} />

            {/* Linhas de produtos e seções de menu (ex: /termografia) — a lista
                vem da tabela product_lines (cadastrável em /admin), não de
                rotas fixas. Boroscópios usa URLs soltas (/linha-t,
                /linha-t/:produto) por compatibilidade; seções novas nascem
                aninhadas (/termografia/linha-d, .../linha-d/:produto).
                SlugRouter decide o que renderizar a partir da profundidade e
                do path inteiro, incluindo o 404 quando nada bate. */}
            <Route path="*" element={<SlugRouter />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
