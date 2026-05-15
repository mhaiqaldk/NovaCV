'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  year: string;
}

export interface VaultData {
  personalDetails: {
    name: string;
    email: string;
    phone: string;
    linkedin: string;
  };
  experience: Experience[];
  education: Education[];
  skills: string[];
}

const defaultData: VaultData = {
  personalDetails: { name: '', email: '', phone: '', linkedin: '' },
  experience: [],
  education: [],
  skills: [],
};

interface VaultContextType {
  data: VaultData;
  updateData: (newData: Partial<VaultData>) => void;
}

const VaultContext = createContext<VaultContextType | undefined>(undefined);

export function VaultProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<VaultData>(defaultData);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('vaultData');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse vault data", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const updateData = (newData: Partial<VaultData>) => {
    setData((prev) => {
      const updated = { ...prev, ...newData };
      localStorage.setItem('vaultData', JSON.stringify(updated));
      return updated;
    });
  };

  if (!isLoaded) {
    return <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}></div>;
  }

  return (
    <VaultContext.Provider value={{ data, updateData }}>
      {children}
    </VaultContext.Provider>
  );
}

export function useVault() {
  const context = useContext(VaultContext);
  if (context === undefined) {
    throw new Error('useVault must be used within a VaultProvider');
  }
  return context;
}
