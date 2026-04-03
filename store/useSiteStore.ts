import { create } from 'zustand';

interface GeneratedCode { html: string; css: string; js: string; dependencies: string[]; }

interface SiteState {
  prompt: string; isGenerating: boolean; generatedCode: GeneratedCode;
  setPrompt: (p: string) => void; setGenerating: (v: boolean) => void;
  setGeneratedCode: (c: Partial<GeneratedCode>) => void;
}

export const useSiteStore = create<SiteState>((set) => ({
  prompt: '', isGenerating: false,
  generatedCode: { html: '', css: '', js: '', dependencies: [] },
  setPrompt: (prompt) => set({ prompt }),
  setGenerating: (isGenerating) => set({ isGenerating }),
  setGeneratedCode: (code) => set((state) => ({ generatedCode: { ...state.generatedCode, ...code } })),
}));