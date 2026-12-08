import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface QuoteContextValue {
  selectedService: string;
  setSelectedService: (service: string) => void;
  requestQuote: (serviceTitle?: string) => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [selectedService, setSelectedService] = useState<string>('');
  const navigate = useNavigate();

  const requestQuote = useCallback(
    (serviceTitle?: string) => {
      if (serviceTitle) {
        setSelectedService(serviceTitle);
        navigate(`/?service=${encodeURIComponent(serviceTitle)}#contact`);
      } else {
        navigate('/#contact');
      }
    },
    [navigate],
  );

  return (
    <QuoteContext.Provider value={{ selectedService, setSelectedService, requestQuote }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error('useQuote must be used inside QuoteProvider');
  }
  return ctx;
}

