import { useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_PRICING_CONFIG,
  DEFAULT_REBOST_PRODUCTS,
  PricingConfig,
  RebostProduct,
  RequestStatus,
  TRUNK_GAMES,
  WaitlistProfile,
  WaitlistSubmission,
} from './data/triassaData';
import { Header } from './components/Header';
import { HeroAndPhilosophy } from './components/HeroAndPhilosophy';
import { ExperiencesAndSeasons } from './components/ExperiencesAndSeasons';
import { CompaniesAndSchools } from './components/CompaniesAndSchools';
import { RebostSection } from './components/RebostSection';
import { WaitlistAndWindows } from './components/WaitlistAndWindows';
import { Footer } from './components/Footer';
import { AdminPortal } from './components/AdminPortal';
import { AdminLoginModal } from './components/AdminLoginModal';

const STORAGE_KEYS = {
  pricing: 'triassa_v3_pricing',
  products: 'triassa_v4_products',
  submissions: 'triassa_v3_submissions',
  visits: 'triassa_v3_visits',
  logo: 'triassa_v3_logo',
  contact: 'triassa_v3_contact',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // Ignore storage read errors
  }
  return fallback;
}

export default function App() {
  const [userRole, setUserRole] = useState<'customer' | 'admin'>('customer');
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  const [pricingConfig, setPricingConfig] = useState<PricingConfig>(() => ({
    ...DEFAULT_PRICING_CONFIG,
    ...readJson<Partial<PricingConfig>>(STORAGE_KEYS.pricing, {}),
  }));

  const [products, setProducts] = useState<RebostProduct[]>(() =>
    readJson<RebostProduct[]>(STORAGE_KEYS.products, DEFAULT_REBOST_PRODUCTS)
  );

  // Starts strictly empty — no invented submissions
  const [submissions, setSubmissions] = useState<WaitlistSubmission[]>(() =>
    readJson<WaitlistSubmission[]>(STORAGE_KEYS.submissions, [])
  );

  const [pilotVisits, setPilotVisits] = useState<number>(() => {
    const stored = readJson<number>(STORAGE_KEYS.visits, 0);
    return stored + 1;
  });

  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.logo);
    } catch {
      return null;
    }
  });

  const [contact, setContact] = useState<{ email: string; phone: string }>(() =>
    readJson<{ email: string; phone: string }>(STORAGE_KEYS.contact, {
      email: '',
      phone: '',
    })
  );

  // Customer selection state
  const [profile, setProfile] = useState<WaitlistProfile>('parella');
  const [selectedGameId, setSelectedGameId] = useState<string>(TRUNK_GAMES[0].id);
  const [digitalDisconnectOptIn, setDigitalDisconnectOptIn] = useState<boolean>(false);
  const [challenge72h, setChallenge72h] = useState<boolean>(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.pricing, JSON.stringify(pricingConfig));
    } catch {
      // Ignore storage errors
    }
  }, [pricingConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // Ignore storage errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.submissions, JSON.stringify(submissions));
    } catch {
      // Ignore storage errors
    }
  }, [submissions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.visits, JSON.stringify(pilotVisits));
    } catch {
      // Ignore storage errors
    }
  }, [pilotVisits]);

  useEffect(() => {
    try {
      if (logoDataUrl) {
        localStorage.setItem(STORAGE_KEYS.logo, logoDataUrl);
      } else {
        localStorage.removeItem(STORAGE_KEYS.logo);
      }
    } catch {
      // Ignore storage errors
    }
  }, [logoDataUrl]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.contact, JSON.stringify(contact));
    } catch {
      // Ignore storage errors
    }
  }, [contact]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Keep Cel i Rebost catalog price synchronized with Admin's celRebostNet setting
  const syncedProducts = useMemo(
    () =>
      products.map((p) =>
        p.id === 'tast-cel-rebost'
          ? {
              ...p,
              price: pricingConfig.celRebostNet,
              vatNote: `${pricingConfig.celRebostNet} € nets/persona (+ IVA) · Mín. 8 places`,
            }
          : p
      ),
    [products, pricingConfig.celRebostNet]
  );

  const totalAddonCount = useMemo(
    () => Object.values(cart).reduce((sum, q) => sum + q, 0),
    [cart]
  );

  function showToast(msg: string) {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }

  function scrollToWaitlist(nextProfile?: WaitlistProfile) {
    if (nextProfile) setProfile(nextProfile);
    const el = document.getElementById('llista-espera');
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleUpdateAddonQty(productId: string, delta: number) {
    const product = syncedProducts.find((p) => p.id === productId);
    setCart((prev) => {
      const nextQty = Math.max(0, Math.min(12, (prev[productId] || 0) + delta));
      const updated = { ...prev };
      if (nextQty === 0) {
        delete updated[productId];
      } else {
        updated[productId] = nextQty;
      }
      return updated;
    });
    if (product && delta > 0) {
      showToast(`Afegit: ${product.name}`);
    }
  }

  function handleUpdateProductPrice(id: string, price: number) {
    if (id === 'tast-cel-rebost') {
      setPricingConfig((prev) => ({ ...prev, celRebostNet: price }));
    }
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, price, vatNote: `${price} € nets (+ IVA)` } : p
      )
    );
  }

  function handleSubmitWaitlist(entry: WaitlistSubmission) {
    setSubmissions((prev) => [entry, ...prev]);
    showToast(`Inscripció ${entry.id} registrada a la llista d’espera`);
  }

  function handleResetAll() {
    setPricingConfig(DEFAULT_PRICING_CONFIG);
    setProducts(DEFAULT_REBOST_PRODUCTS);
    setSubmissions([]);
    setPilotVisits(1);
    setCart({});
    showToast('Dades del pilot i tarifes restaurades');
  }

  // ADMINISTRATOR VIEW
  if (userRole === 'admin') {
    return (
      <>
        <AdminPortal
          logoDataUrl={logoDataUrl}
          pricingConfig={pricingConfig}
          products={syncedProducts}
          submissions={submissions}
          pilotVisits={pilotVisits}
          contactEmail={contact.email}
          contactPhone={contact.phone}
          onChangePricing={setPricingConfig}
          onUpdateProductPrice={handleUpdateProductPrice}
          onUpdateStatus={(id: string, status: RequestStatus) =>
            setSubmissions((prev) =>
              prev.map((s) => (s.id === id ? { ...s, status } : s))
            )
          }
          onDeleteSubmission={(id: string) =>
            setSubmissions((prev) => prev.filter((s) => s.id !== id))
          }
          onAdjustVisits={(delta) => setPilotVisits((v) => Math.max(0, v + delta))}
          onUploadLogo={(dataUrl) => {
            setLogoDataUrl(dataUrl);
            showToast(dataUrl ? 'Logotip actualitzat' : 'Logotip vectorial restaurat');
          }}
          onUpdateContact={(email, phone) => setContact({ email, phone })}
          onResetAll={handleResetAll}
          onExitAdmin={() => {
            setUserRole('customer');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 px-4 py-3 bg-[#1C1A17] text-[#F4EFE6] text-xs font-medium rounded-sm border border-white/15 shadow-md"
          >
            {toastMessage}
          </div>
        )}
      </>
    );
  }

  // CUSTOMER VIEW (Public la Triassa Website)
  return (
    <div className="min-h-screen flex flex-col bg-[#F4EFE6] text-[#1C1A17]">
      <Header
        logoDataUrl={logoDataUrl}
        addonCount={totalAddonCount}
        onWaitlistClick={() => scrollToWaitlist()}
      />

      <main className="flex-1">
        <HeroAndPhilosophy
          pricingConfig={pricingConfig}
          onWaitlistClick={(p) => scrollToWaitlist(p)}
        />

        <ExperiencesAndSeasons
          pricingConfig={pricingConfig}
          selectedGameId={selectedGameId}
          digitalDisconnectOptIn={digitalDisconnectOptIn}
          challenge72h={challenge72h}
          onSelectGame={(id) => {
            setSelectedGameId(id);
            const g = TRUNK_GAMES.find((x) => x.id === id);
            if (g) showToast(`Bagul escollit: ${g.title}`);
          }}
          onToggleDigitalDisconnect={() => {
            setDigitalDisconnectOptIn((prev) => {
              const next = !prev;
              showToast(
                next
                  ? 'Opció Desconnexió Digital activada (urna soterrada · 0 €)'
                  : 'Opció Desconnexió Digital desmarcada'
              );
              return next;
            });
          }}
          onToggleChallenge72h={() => {
            setChallenge72h((prev) => {
              const next = !prev;
              if (next) setDigitalDisconnectOptIn(true);
              showToast(
                next ? 'Repte voluntari 72 h marcat (3 nits)' : 'Estada estàndard de 2 nits'
              );
              return next;
            });
          }}
          onJumpToWaitlist={() => {
            handleUpdateAddonQty('tast-cel-rebost', 1);
            scrollToWaitlist();
          }}
        />

        <CompaniesAndSchools
          pricingConfig={pricingConfig}
          onSelectProfile={(p) => scrollToWaitlist(p)}
        />

        <RebostSection
          products={syncedProducts}
          cart={cart}
          onUpdateQty={handleUpdateAddonQty}
          onGoToWaitlist={() => scrollToWaitlist()}
        />

        <WaitlistAndWindows
          pricingConfig={pricingConfig}
          products={syncedProducts}
          profile={profile}
          selectedGameId={selectedGameId}
          digitalDisconnectOptIn={digitalDisconnectOptIn}
          challenge72h={challenge72h}
          cart={cart}
          onChangeProfile={setProfile}
          onSelectGame={setSelectedGameId}
          onToggleDigitalDisconnect={() => setDigitalDisconnectOptIn((prev) => !prev)}
          onToggleChallenge72h={() => {
            setChallenge72h((prev) => {
              const next = !prev;
              if (next) setDigitalDisconnectOptIn(true);
              return next;
            });
          }}
          onUpdateAddonQty={handleUpdateAddonQty}
          onSubmitWaitlist={handleSubmitWaitlist}
        />
      </main>

      <Footer
        logoDataUrl={logoDataUrl}
        contactEmail={contact.email}
        contactPhone={contact.phone}
        onOpenAdminLogin={() => setShowAdminLogin(true)}
      />

      {showAdminLogin && (
        <AdminLoginModal
          onSuccess={() => {
            setShowAdminLogin(false);
            setUserRole('admin');
            window.scrollTo({ top: 0 });
          }}
          onClose={() => setShowAdminLogin(false)}
        />
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 bg-[#1C1A17] text-[#F4EFE6] text-xs font-medium rounded-sm border border-white/15 shadow-md"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
