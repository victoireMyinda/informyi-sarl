import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/hooks/useLanguage";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Services } from "@/pages/Services";
import { Team } from "@/pages/Team";
import { Partners } from "@/pages/Partners";
import { Media } from "@/pages/Media";
import { MediaArticleDetail } from "@/pages/MediaArticleDetail";
import { Contact } from "@/pages/Contact";

const App = () => {
  const { language, dictionary, toggleLanguage } = useLanguage();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <Navbar language={language} dictionary={dictionary} onLanguageToggle={toggleLanguage} />

        <main>
          <Routes>
            <Route path="/" element={<Home language={language} dictionary={dictionary} />} />
            <Route path="/about" element={<About language={language} dictionary={dictionary} />} />
            <Route path="/services" element={<Services language={language} dictionary={dictionary} />} />
            <Route path="/team" element={<Team language={language} dictionary={dictionary} />} />
            <Route path="/partners" element={<Partners dictionary={dictionary} />} />
            <Route path="/media" element={<Media language={language} dictionary={dictionary} />} />
            <Route
              path="/media/:slug"
              element={<MediaArticleDetail language={language} dictionary={dictionary} />}
            />
            <Route path="/contact" element={<Contact dictionary={dictionary} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer dictionary={dictionary} />
      </div>
    </BrowserRouter>
  );
};

export default App;
