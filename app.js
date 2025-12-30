const { useState, useEffect, useMemo, useRef } = React;

// --- ICONS ---
const IconWrapper = ({ children, className, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>{children}</svg>
);
const Search = (props) => <IconWrapper {...props}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></IconWrapper>;
const ExternalLink = (props) => <IconWrapper {...props}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></IconWrapper>;
const Heart = (props) => <IconWrapper {...props}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></IconWrapper>;
const Briefcase = (props) => <IconWrapper {...props}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></IconWrapper>;
const Building2 = (props) => <IconWrapper {...props}><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></IconWrapper>;
const Globe = (props) => <IconWrapper {...props}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z"/></IconWrapper>;
const TrendingUp = (props) => <IconWrapper {...props}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></IconWrapper>;
const ShoppingBag = (props) => <IconWrapper {...props}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></IconWrapper>;
const Code = (props) => <IconWrapper {...props}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></IconWrapper>;
const Car = (props) => <IconWrapper {...props}><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></IconWrapper>;
const Zap = (props) => <IconWrapper {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></IconWrapper>;
const Wrench = (props) => <IconWrapper {...props}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></IconWrapper>;
const Sun = (props) => <IconWrapper {...props}><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></IconWrapper>;
const Moon = (props) => <IconWrapper {...props}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></IconWrapper>;
const ArrowRight = (props) => <IconWrapper {...props}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></IconWrapper>;
const ArrowUp = (props) => <IconWrapper {...props}><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></IconWrapper>;

const Header = ({ onSearch, searchTerm, toggleTheme, isDark, searchInputRef }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg"><Briefcase className="w-5 h-5 text-white" /></div>
          <span className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">OneStop<span className="text-indigo-600 dark:text-indigo-400">Careers</span></span>
        </div>
        
        <div className="flex items-center gap-4">
            <div className={`hidden md:flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-2 w-64 lg:w-96 transition-opacity duration-200 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}>
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input ref={isScrolled ? searchInputRef : null} type="text" placeholder="Search companies... (Press '/')" className="bg-transparent border-none outline-none text-sm w-full text-slate-700 dark:text-slate-200 placeholder-slate-400" value={searchTerm} onChange={(e) => onSearch(e.target.value)} />
            </div>
            
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300">
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ searchTerm, onSearch, searchInputRef }) => {
    
    const handleGo = () => {
        if (!searchTerm.trim()) return;
        
        const term = searchTerm.toLowerCase();
        // Find best match: Exact match > Starts with > Includes
        const bestMatch = COMPANIES_DATA.find(c => c.name.toLowerCase() === term) ||
                          COMPANIES_DATA.find(c => c.name.toLowerCase().startsWith(term)) ||
                          COMPANIES_DATA.find(c => c.name.toLowerCase().includes(term));
                          
        if (bestMatch) {
            window.open(bestMatch.url, '_blank');
        } else {
            alert('No matching company found to redirect.');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleGo();
        }
    };

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-indigo-50 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-200 dark:bg-blue-900 rounded-full mix-blend-multiply dark:mix-blend-normal filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      
      <div className="relative max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">Skip the search. <br className="hidden sm:block" /><span className="text-indigo-600 dark:text-indigo-400">Go straight to the careers page.</span></h1>
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">Don't waste time navigating complex corporate sites. Click any card below to jump directly to the official job listings.</p>
        
        {/* STYLISH SEARCH BAR */}
        <div className="relative max-w-xl mx-auto group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-2 transition-colors duration-300">
                <div className="pl-4 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-slate-400" />
                </div>
                <input 
                    ref={searchInputRef}
                    type="text" 
                    className="flex-grow w-full px-4 py-3 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none text-lg" 
                    placeholder="Type a company (Press '/')..." 
                    value={searchTerm} 
                    onChange={(e) => onSearch(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button 
                    onClick={handleGo}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 flex items-center gap-2 transform hover:scale-105 active:scale-95 shadow-md"
                >
                    GO <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
         <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">Pro tip: Press <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">/</kbd> to search, <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">Esc</kbd> to clear.</p>
      </div>
    </section>
  );
};

const FilterBar = ({ selectedCategory, onSelectCategory }) => {
    const icons = { 
        "All": <Globe className="w-4 h-4" />, 
        "Tech": <Code className="w-4 h-4" />, 
        "Finance": <TrendingUp className="w-4 h-4" />, 
        "Consulting": <Briefcase className="w-4 h-4" />, 
        "Healthcare": <Heart className="w-4 h-4" />, 
        "Retail": <ShoppingBag className="w-4 h-4" />, 
        "Media": <Building2 className="w-4 h-4" />,
        "Automotive": <Car className="w-4 h-4" />,
        "Energy": <Zap className="w-4 h-4" />,
        "Industrial": <Wrench className="w-4 h-4" />
    };
  return (
    <div className="sticky top-20 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-100 dark:border-slate-800 py-4 mb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar">
        <div className="flex space-x-2 md:justify-center min-w-max">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => onSelectCategory(cat)} className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${selectedCategory === cat ? 'bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-105' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:hover:text-indigo-400'}`}>{icons[cat] || <Globe className="w-4 h-4" />}{cat}</button>
          ))}
        </div>
      </div>
    </div>
  );
};

const CompanyCard = ({ company, isFavorite, toggleFavorite }) => {
  // Using Google's favicon service for better reliability on non-tech companies
  const logoUrl = `https://www.google.com/s2/favicons?domain=${company.domain}&sz=128`;
  
  return (
    <div className="group relative bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-6 hover:shadow-xl hover:border-indigo-100 dark:hover:border-indigo-900 transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-700 bg-white p-1 flex items-center justify-center">
            <img 
                src={logoUrl} 
                alt={`${company.name} logo`} 
                className="w-full h-full object-contain" 
                loading="lazy"
                onError={(e) => { 
                    e.target.style.display = 'none'; 
                    e.target.parentNode.classList.add('bg-indigo-50', 'dark:bg-slate-700');
                    const fallback = document.createElement('div');
                    fallback.innerText = company.name.charAt(0);
                    fallback.className = 'text-indigo-600 dark:text-indigo-400 font-bold text-xl';
                    e.target.parentNode.appendChild(fallback);
                }} 
            />
        </div>
        <button onClick={(e) => { e.preventDefault(); toggleFavorite(company.id); }} className={`p-2 rounded-full transition-colors ${isFavorite ? 'text-red-500 bg-red-50 dark:bg-red-900/30' : 'text-slate-300 dark:text-slate-600 hover:text-red-400 hover:bg-slate-50 dark:hover:bg-slate-700'}`} title="Save to favorites"><Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} /></button>
      </div>
      <div className="mb-4 flex-grow">
        <div className="flex items-center gap-2 mb-1"><h3 className="text-lg font-bold text-slate-900 dark:text-white">{company.name}</h3><span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 font-medium">{company.industry}</span></div>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{company.desc}</p>
      </div>
      <a href={company.url} target="_blank" rel="noopener noreferrer" className="mt-auto w-full flex items-center justify-center gap-2 bg-slate-50 dark:bg-slate-700 hover:bg-indigo-600 dark:hover:bg-indigo-600 text-slate-700 dark:text-slate-200 hover:text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 group-hover:shadow-md">View Careers<ExternalLink className="w-4 h-4" /></a>
    </div>
  );
};

const ScrollTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };
        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-8 right-8 z-50 p-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg transition-all duration-300 transform hover:scale-110 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
            aria-label="Back to top"
        >
            <ArrowUp className="w-6 h-6" />
        </button>
    );
};

const Footer = () => (
  <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-20 transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="flex items-center justify-center gap-2 mb-4"><div className="bg-indigo-600 p-1.5 rounded-md"><Briefcase className="w-4 h-4 text-white" /></div><span className="font-bold text-slate-800 dark:text-white">OneStop Careers</span></div>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">This site is a directory and only redirects to official company careers pages. <br/>All trademarks belong to their respective owners.</p>
      <div className="text-xs text-slate-400 dark:text-slate-600">© {new Date().getFullYear()} OneStop Careers. All rights reserved.</div>
    </div>
  </footer>
);

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const searchInputRef = useRef(null);
  
  useEffect(() => { const saved = localStorage.getItem('oneStopFavorites'); if (saved) { setFavorites(JSON.parse(saved)); } }, []);
  useEffect(() => { localStorage.setItem('oneStopFavorites', JSON.stringify(favorites)); }, [favorites]);
  
  // Dark mode logic
  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark';
    setDarkMode(isDark);
    if (isDark) {
        document.documentElement.classList.add('dark');
    }
  }, []);

  // Keyboard Shortcuts Handler
  useEffect(() => {
      const handleGlobalKeyDown = (e) => {
          // If user presses '/', focus search
          if (e.key === '/' && document.activeElement !== searchInputRef.current) {
              e.preventDefault();
              searchInputRef.current?.focus();
          }
          // If user presses 'Escape', clear search and blur
          if (e.key === 'Escape') {
              setSearchTerm('');
              searchInputRef.current?.blur();
          }
      };

      window.addEventListener('keydown', handleGlobalKeyDown);
      return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const toggleTheme = () => {
      setDarkMode(!darkMode);
      if (!darkMode) {
          document.documentElement.classList.add('dark');
          localStorage.setItem('theme', 'dark');
      } else {
          document.documentElement.classList.remove('dark');
          localStorage.setItem('theme', 'light');
      }
  };
  
  const toggleFavorite = (id) => { if (favorites.includes(id)) { setFavorites(favorites.filter(favId => favId !== id)); } else { setFavorites([...favorites, id]); } };
  
  const filteredCompanies = useMemo(() => { 
    return COMPANIES_DATA.filter(company => { 
        const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) || company.desc.toLowerCase().includes(searchTerm.toLowerCase()); 
        const matchesCategory = selectedCategory === "All" || company.industry === selectedCategory; 
        return matchesSearch && matchesCategory; 
    }); 
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 font-sans text-slate-900 dark:text-white selection:bg-indigo-100 selection:text-indigo-700 dark:selection:bg-indigo-900 dark:selection:text-indigo-200 transition-colors duration-300">
      <Header onSearch={setSearchTerm} searchTerm={searchTerm} toggleTheme={toggleTheme} isDark={darkMode} searchInputRef={searchInputRef} />
      <main>
        <Hero searchTerm={searchTerm} onSearch={setSearchTerm} searchInputRef={searchInputRef} />
        <FilterBar selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{searchTerm || selectedCategory !== 'All' ? 'Search Results' : 'Top Companies'} <span className="ml-2 text-sm font-normal text-slate-500 dark:text-slate-400">({filteredCompanies.length} companies)</span></h2>
            {favorites.length > 0 && (<div className="hidden sm:flex items-center gap-1 text-sm text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400 px-3 py-1 rounded-full font-medium"><Heart className="w-4 h-4 fill-current" />{favorites.length} Saved</div>)}
          </div>
          {filteredCompanies.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredCompanies.map(company => (<CompanyCard key={company.id} company={company} isFavorite={favorites.includes(company.id)} toggleFavorite={toggleFavorite} />))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 transition-colors duration-300"><Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" /><h3 className="text-lg font-medium text-slate-900 dark:text-white">No companies found</h3><p className="text-slate-500 dark:text-slate-400">Try adjusting your search or category filter.</p><button onClick={() => {setSearchTerm(''); setSelectedCategory('All');}} className="mt-4 text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Clear all filters</button></div>
          )}
        </div>
      </main>
      <ScrollTopButton />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);