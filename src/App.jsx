import React, { useState, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { usePulls } from './hooks/usePulls';

// --- DATA IMPORTS (UPDATED TO USE UPLOADED FILES) ---
// NOTE: Files are imported based on the structure provided by the platform (e.g., 'uploaded:Technology.json')
// When you copy this locally, you must adjust these import paths to match your local file structure (e.g., './data/Technology.json')
import techData from './data/Technology.json';
import scienceData from './data/ScienceSpace.json';
import businessData from './data/BusinessBigCompanies.json';
import entData from './data/EntertainmentCelebrities.json';
import sportsData from './data/Sports.json';
import globalData from './data/GlobalEvents.json';
import naturalData from './data/NaturalPhenomenaEarthEvents.json';
import wildData from './data/Wildcards.json';
import poliData from './data/Political.json';

// Components
import Header from './components/Header';
import AdModal from './components/AdModal';
import MainMenu from './components/MainMenu';
import CardGrid from './components/CardGrid';
import CategorySelectScreen from './components/CategorySelectScreen';
import SavedCardsScreen from './components/SavedCardsScreen';
import StoreScreen from './components/StoreScreen';
import SettingsScreen from './components/SettingsScreen';

// --- CONSTANTS ---
// These category names are derived directly from the JSON files and the original request.
const CATEGORIES = [
  "Technology", 
  "Science & Space", 
  "Business & Big Companies",
  "Entertainment & Celebrities", 
  "Sports", 
  "Global Events",
  "Natural Phenomena & Earth Events", 
  "Wildcards", 
  // NOTE: The uploaded 'Political.json' uses "Political (Safe Mode)" as its category name. 
  // I will use the intended name "Political" but map the data source to the uploaded file's content.
  "Political" 
];

const DATA_MAP = {
  "Technology": techData,
  "Science & Space": scienceData,
  "Business & Big Companies": businessData,
  "Entertainment & Celebrities": entData,
  "Sports": sportsData,
  "Global Events": globalData,
  "Natural Phenomena & Earth Events": naturalData,
  "Wildcards": wildData,
  // Mapping the conceptual "Political" category to the content of the uploaded Political file.
  "Political": poliData 
};


export default function App() {
  // --- STATE ---
  const [currentView, setCurrentView] = useState('mainMenu'); // mainMenu, mixedCard, categorySelect, categoryCard, savedCards, store, settings, viewSaved
  const [toastMsg, setToastMsg] = useState(null);
  
  // Settings & Economy
  const [darkMode, setDarkMode] = useLocalStorage('ueb_darkmode', false);
  const [hasGold, setHasGold] = useLocalStorage('ueb_gold', false);
  const [unlockedCats, setUnlockedCats] = useLocalStorage('ueb_unlocks', {});
  
  // Saves Logic
  const [mixedSaves, setMixedSaves] = useLocalStorage('ueb_mixed_saves', []);
  const [mixedMax, setMixedMax] = useLocalStorage('ueb_mixed_max', 3);
  
  // Initialize category saves state structure if not present
  const initialCatSaves = CATEGORIES.reduce((acc, cat) => ({...acc, [cat]: []}), {});
  const [catSaves, setCatSaves] = useLocalStorage('ueb_cat_saves', initialCatSaves);
  
  // Initialize category limits structure if not present
  const initialCatLimits = CATEGORIES.reduce((acc, cat) => ({...acc, [cat]: 3}), {});
  const [catLimits, setCatLimits] = useLocalStorage('ueb_cat_limits', initialCatLimits);

  // Active Game State (not persisted until saved)
  const [activeCard, setActiveCard] = useState(null);

  // Ad State
  const [adOpen, setAdOpen] = useState(false);
  const [adReason, setAdReason] = useState(null); // 'pulls', 'mixedLimit', 'catLimit'
  const [adCategoryTarget, setAdCategoryTarget] = useState(null);

  // Pulls Hook
  const { pulls, consumePull, addPulls } = usePulls(10, (amount) => {
    showToast(`Pulls refreshed! (+${amount})`);
  });

  // --- EFFECTS ---
  useEffect(() => {
    // Dark mode application
    if (darkMode) document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    // Logic to update state immediately if Gold is purchased elsewhere
    if (hasGold) {
        setMixedMax(5);
        setUnlockedCats(CATEGORIES.reduce((acc, cat) => ({...acc, [cat]: true}), {}));
        setCatLimits(CATEGORIES.reduce((acc, cat) => ({...acc, [cat]: 5}), {}));
    }
  }, [hasGold, setMixedMax, setUnlockedCats, setCatLimits]);


  // --- HELPERS ---
  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const showBingo = () => showToast("BINGO! 🎉");

  const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => [...arr].sort(() => 0.5 - Math.random());

  // --- ACTIONS ---

  const generateMixedCard = () => {
    if (pulls < 1) {
      alert("Not enough pulls! You can watch an ad or wait for refill.");
      return;
    }
    consumePull();
    
    // Generate mixed card: one prediction from each of the 9 categories.
    const newTiles = CATEGORIES.map((cat, index) => {
      const pred = getRandomItem(DATA_MAP[cat]);
      return { 
        ...pred, 
        // Use the conceptual name for display, regardless of the JSON file's internal category name (e.g., use "Political" instead of "Political (Safe Mode)")
        category: cat,
        marked: false, 
        uid: Math.random() // uid for key
      }; 
    });

    setActiveCard({
      id: crypto.randomUUID(),
      type: 'mixed',
      category: null,
      tiles: shuffle(newTiles), // Shuffle the 9 predictions on the grid
      createdAt: Date.now()
    });
    setCurrentView('mixedCard');
  };

  const generateCategoryCard = (cat) => {
    if (pulls < 1) {
      alert("Not enough pulls! You can watch an ad or wait for refill.");
      return;
    }
    consumePull();

    const data = DATA_MAP[cat];
    const shuffled = shuffle(data);
    // Get 9 predictions from the single category
    const selected = shuffled.slice(0, 9).map(item => ({
      ...item, 
      category: cat, // Use the conceptual name for display
      marked: false, 
      uid: Math.random()
    }));

    setActiveCard({
      id: crypto.randomUUID(),
      type: 'category',
      category: cat,
      tiles: selected,
      createdAt: Date.now()
    });
    setCurrentView('categoryCard');
  };

  const handleTileToggle = (index) => {
    if (!activeCard) return;
    const newTiles = [...activeCard.tiles];
    newTiles[index].marked = !newTiles[index].marked;
    setActiveCard({ ...activeCard, tiles: newTiles });
  };

  // --- UNLOCKS & STORE ---

  const unlockCategory = (cat) => {
    if (window.confirm(`Unlock ${cat} for $1? This grants +10 pulls and 3 save slots.`)) {
      setUnlockedCats(prev => ({...prev, [cat]: true}));
      addPulls(10);
      // Ensure limit is set to 3 if it was 0, though initial state usually prevents this.
      setCatLimits(prev => ({...prev, [cat]: Math.max(prev[cat] || 0, 3)})); 
      showToast(`${cat} Unlocked! +10 Pulls!`);
    }
  };

  const buyGold = () => {
    if (window.confirm("Buy Gold Tier for $9.99? This is a permanent upgrade.")) {
      setHasGold(true);
      // The useEffect hook handles updating limits and unlocks across the app automatically.
      showToast("Gold Tier Activated! Ads removed. All categories unlocked. All limits set to 5.");
    }
  };

  // --- SAVING ---

  const saveActiveCard = () => {
    if (!activeCard) return;

    if (activeCard.type === 'mixed') {
      const limit = hasGold ? 5 : mixedMax;
      if (mixedSaves.length >= limit) {
        if (!hasGold && limit < 5) {
          if(window.confirm("Mixed Card Slots full. Watch Ad to unlock an extra slot (Max 5)?")) {
            setAdReason('mixedLimit');
            setAdOpen(true);
          }
        } else {
          alert("Save slots full! Delete a card or upgrade to Gold.");
        }
        return;
      }
      setMixedSaves(prev => [activeCard, ...prev]);
      showToast("Card Saved!");
    } 
    else {
      // Category Card
      const cat = activeCard.category;
      const limit = hasGold ? 5 : (catLimits[cat] || 3);
      const currentCount = catSaves[cat]?.length || 0;

      if (currentCount >= limit) {
        if (!hasGold && limit < 5) {
          if(window.confirm(`${cat} slots full. Watch Ad to unlock an extra slot (Max 5)?`)) {
            setAdReason('catLimit');
            setAdCategoryTarget(cat);
            setAdOpen(true);
          }
        } else {
          alert("Save slots full! Delete a card or upgrade to Gold.");
        }
        return;
      }
      setCatSaves(prev => ({
        ...prev,
        [cat]: [activeCard, ...(prev[cat] || [])]
      }));
      showToast("Card Saved!");
    }
  };

  const deleteSavedCard = (id, type, cat) => {
    if(!window.confirm("Delete this saved card? This cannot be undone.")) return;
    if (type === 'mixed') {
      setMixedSaves(prev => prev.filter(c => c.id !== id));
      showToast("Mixed Card Deleted.");
    } else {
      setCatSaves(prev => ({
        ...prev,
        [cat]: prev[cat].filter(c => c.id !== id)
      }));
      showToast("Category Card Deleted.");
    }
  };

  const openSavedCard = (card) => {
    // NOTE: This loads the saved card object, preserving the 'marked' states.
    setActiveCard(card); 
    setCurrentView(card.type === 'mixed' ? 'mixedCard' : 'categoryCard');
  };

  // --- ADS ---

  const handleAdReward = () => {
    if (adReason === 'pulls') {
      addPulls(3);
      showToast("+3 Pulls Received!");
    } else if (adReason === 'mixedLimit') {
      setMixedMax(prev => Math.min(prev + 1, 5)); // Increment by 1 up to 5
      showToast("Mixed Save Limit Increased!");
    } else if (adReason === 'catLimit') {
      const targetCat = adCategoryTarget;
      setCatLimits(prev => ({
        ...prev,
        [targetCat]: Math.min(prev[targetCat] + 1, 5)
      }));
      showToast(`${targetCat} Save Limit Increased!`);
    }
    setAdReason(null);
    setAdCategoryTarget(null);
  };

  // --- RENDER HELPERS ---

  const renderActiveCardScreen = () => {
    const isCategoryCard = activeCard.type === 'category';
    const limit = hasGold 
      ? 5 
      : (isCategoryCard ? (catLimits[activeCard.category] || 3) : mixedMax);
    const count = isCategoryCard ? (catSaves[activeCard.category]?.length || 0) : mixedSaves.length;

    return (
      <div>
        <button onClick={() => setCurrentView('mainMenu')}>← Menu</button>
        <h2>{activeCard.type === 'mixed' ? "Mixed Card" : `${activeCard.category} Card`}</h2>
        <p style={{fontSize: '0.85rem', opacity: 0.7}}>
          Saved Slots: {count} / {limit}
        </p>
        <CardGrid 
          tiles={activeCard.tiles} 
          onToggleTile={handleTileToggle}
          onBingo={showBingo}
        />
        <div style={{display: 'flex', gap: '10px', justifyContent: 'center'}}>
           <button 
             className="primary-btn" 
             onClick={saveActiveCard}
             disabled={count >= limit && hasGold} // If gold, max save is 5. If limit is 5, disable.
           >
             Save Card
           </button>
           {!hasGold && count >= limit && limit < 5 && (
              <button 
                onClick={saveActiveCard}
                style={{ border: '2px dashed var(--primary)', backgroundColor: 'transparent' }}
              >
                📺 Watch Ad for +1 Save Slot
              </button>
           )}
        </div>
      </div>
    );
  }

  // --- MAIN RENDER ---

  return (
    <div className="container">
      <Header 
        pulls={pulls} 
        hasGold={hasGold} 
        goHome={() => setCurrentView('mainMenu')}
        goToSettings={() => setCurrentView('settings')}
      />

      {currentView === 'mainMenu' && (
        <MainMenu 
          pulls={pulls}
          hasGold={hasGold}
          onNavigate={setCurrentView}
          onWatchAd={() => { setAdReason('pulls'); setAdOpen(true); }}
        />
      )}

      {(currentView === 'mixedCard' || currentView === 'categoryCard') && activeCard && (
        renderActiveCardScreen()
      )}
      
      {/* Fallback for when navigating directly to card view without an active card */}
      {(currentView === 'mixedCard' && !activeCard) && (
        <>
            <button onClick={() => setCurrentView('mainMenu')}>← Menu</button>
            <p>No card generated. Hit 'Generate Mixed Card' from the menu.</p>
            <button className="primary-btn" onClick={generateMixedCard}>Generate Mixed Card</button>
        </>
      )}


      {currentView === 'categorySelect' && (
        <CategorySelectScreen 
          categories={CATEGORIES}
          unlockedCategories={unlockedCats}
          hasGold={hasGold}
          onUnlock={unlockCategory}
          onSelectCategory={(cat) => {
             // Check pulls before navigating to generation screen
             if (pulls < 1) {
                alert("Not enough pulls! Watch an ad or wait for refill.");
                return;
             }
             generateCategoryCard(cat);
          }}
          onBack={() => setCurrentView('mainMenu')}
        />
      )}

      {currentView === 'savedCards' && (
        <SavedCardsScreen 
          savedMixed={mixedSaves}
          savedCategories={catSaves}
          onOpen={openSavedCard}
          onDelete={deleteSavedCard}
          onBack={() => setCurrentView('mainMenu')}
        />
      )}

      {currentView === 'store' && (
        <StoreScreen 
          hasGold={hasGold}
          onBuyGold={buyGold}
          onBack={() => setCurrentView('mainMenu')}
        />
      )}

      {currentView === 'settings' && (
        <SettingsScreen 
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode(!darkMode)}
          onBack={() => setCurrentView('mainMenu')}
          onReset={() => {
            // Confirm data clearing
            if(window.confirm('Resetting all app data. Are you sure?')) {
              localStorage.clear();
              window.location.reload();
            }
          }}
        />
      )}

      {/* Ad Modal */}
      <AdModal 
        isOpen={adOpen} 
        onClose={() => setAdOpen(false)}
        onReward={handleAdReward}
        rewardText={
          adReason === 'pulls' ? "+3 Pulls" : "Extra Save Slot"
        }
      />

      {/* Toast Notification */}
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}