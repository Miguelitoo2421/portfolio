import { createContext, useState, useContext } from 'react';
import { HashLoader } from 'react-spinners';
import './LanguageContext.css'; // Reutilizamos los estilos del loader

const LoaderContext = createContext();

export const LoaderProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);

  const showLoader = (callback, delay = 1500) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (callback) callback();
    }, delay);
  };

  return (
    <LoaderContext.Provider value={{ showLoader }}>
      {isLoading && (
        <div className="language-loader-overlay">
          <HashLoader
            color="#2563eb"
            loading={isLoading}
            size={80}
            aria-label="Loading Spinner"
            speedMultiplier={1.5}
          />
        </div>
      )}
      {children}
    </LoaderContext.Provider>
  );
};

export const useLoader = () => {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error('useLoader must be used within a LoaderProvider');
  }
  return context;
};
