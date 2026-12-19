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

const asText = (v: unknown) => (typeof v === 'string' ? v : '');
const asObject = (v: unknown) => (v && typeof v === 'object' ? v : {}) as Record<string, unknown>;
const asList = (v: unknown) => (Array.isArray(v) ? v : []);

/** Saved data can be damaged or from an old version: keep what is usable, so the app never crashes on it. */
function readVault(raw: unknown): VaultData {
  const v = asObject(raw);
  const p = asObject(v.personalDetails);
  return {
    personalDetails: { name: asText(p.name), email: asText(p.email), phone: asText(p.phone), linkedin: asText(p.linkedin) },
    experience: asList(v.experience).map(asObject).map((e, i) => ({
      id: asText(e.id) || `exp-${i}`,
      company: asText(e.company),
      role: asText(e.role),
      startDate: asText(e.startDate),
      endDate: asText(e.endDate),
      description: asText(e.description),
    })),
    education: asList(v.education).map(asObject).map((e, i) => ({
      id: asText(e.id) || `edu-${i}`,
      institution: asText(e.institution),
      degree: asText(e.degree),
      year: asText(e.year),
    })),
    skills: [...new Set(asList(v.skills).map(asText).filter(Boolean))],
  };
}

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
        setData(readVault(JSON.parse(saved)));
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
