/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Brain as BrainIcon, Info, ExternalLink, X, BookOpen, Activity, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Detailed anatomical information in Swedish
const LOBE_INFO = {
  'Frontal Lobe': {
    title: 'Pannlob (Frontal Lobe)',
    description: 'Pannloben är hjärnans "VD" och den mest avancerade delen av den mänskliga hjärnan.',
    functions: [
      'Beslutsfattande och planering',
      'Personlighet och socialt beteende',
      'Motorik (rörelsekontroll)',
      'Problemlösning och impulskontroll'
    ],
    benefit: 'Gör det möjligt för oss att tänka abstrakt, planera för framtiden och interagera socialt på ett komplext sätt.',
    color: 'bg-[#4285F4]'
  },
  'Parietal Lobe': {
    title: 'Hjässlob (Parietal Lobe)',
    description: 'Hjässloben fungerar som hjärnans integrationscenter för sensorisk information.',
    functions: [
      'Bearbetning av beröring, tryck och smärta',
      'Rumsuppfattning och navigering',
      'Integration av olika sinnesintryck',
      'Matematisk förståelse och läsning'
    ],
    benefit: 'Gör att vi kan förstå var vår kropp befinner sig i rummet och tolka fysiska sensationer från omvärlden.',
    color: 'bg-[#FBBC05]'
  },
  'Temporal Lobe': {
    title: 'Tinninglob (Temporal Lobe)',
    description: 'Tinningloben är avgörande för vår förmåga att kommunicera och minnas.',
    functions: [
      'Hörsel och ljudbearbetning',
      'Språkförståelse (Wernickes område)',
      'Minnesbildning (tillsammans med hippocampus)',
      'Igenkänning av ansikten och föremål'
    ],
    benefit: 'Låter oss förstå tal, njuta av musik och lagra livslånga minnen.',
    color: 'bg-[#34A853]'
  },
  'Occipital Lobe': {
    title: 'Nacklob (Occipital Lobe)',
    description: 'Nackloben är hjärnans minsta lob men helt dedikerad till vårt viktigaste sinne: synen.',
    functions: [
      'Visuell bearbetning',
      'Tolkning av färg, form och rörelse',
      'Visuell igenkänning',
      'Spatial bearbetning av synintryck'
    ],
    benefit: 'Omvandlar ljussignaler från ögonen till de bilder och den värld vi ser framför oss.',
    color: 'bg-[#EA4335]'
  },
  'Cerebellum': {
    title: 'Lillhjärnan (Cerebellum)',
    description: 'Trots sin storlek innehåller lillhjärnan hälften av alla hjärnans nervceller.',
    functions: [
      'Koordination av rörelser',
      'Balans och hållning',
      'Finmotorik',
      'Motorisk inlärning (t.ex. cykla)'
    ],
    benefit: 'Gör våra rörelser mjuka och precisa, och ser till att vi kan hålla balansen utan att tänka på det.',
    color: 'bg-[#9333EA]'
  },
  'Brainstem': {
    title: 'Hjärnstammen (Brainstem)',
    description: 'Hjärnstammen är den äldsta delen av hjärnan och sköter våra mest basala överlevnadsfunktioner.',
    functions: [
      'Reglering av andning och hjärtrytm',
      'Blodtryckskontroll',
      'Sömncykler och vakenhet',
      'Kommunikation mellan hjärnan och kroppen'
    ],
    benefit: 'Håller oss vid liv genom att automatiskt styra funktioner vi inte kan kontrollera med viljan.',
    color: 'bg-[#71717a]'
  }
};

export default function App() {
  const [selectedLobe, setSelectedLobe] = useState<string | null>(null);
  const [isApiReady, setIsApiReady] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const apiRef = useRef<any>(null);

  useEffect(() => {
    if (!iframeRef.current) return;

    // @ts-ignore
    const client = new window.Sketchfab('1.12.1', iframeRef.current);

    client.init('c1518abfd4d64539b0cf093716e25d4c', {
      success: (api: any) => {
        api.start();
        apiRef.current = api;
        
        api.addEventListener('viewerready', () => {
          setIsApiReady(true);
          
          // Listen for annotation selection
          api.addEventListener('annotationSelect', (index: number) => {
            if (index === -1) {
              setSelectedLobe(null);
              return;
            }
            
            // Map annotation index to our lobe IDs
            // Based on the model: 0: Frontal, 1: Parietal, 2: Temporal, 3: Occipital, 4: Cerebellum, 5: Brainstem
            const lobeIds = ['Frontal Lobe', 'Parietal Lobe', 'Temporal Lobe', 'Occipital Lobe', 'Cerebellum', 'Brainstem'];
            if (index >= 0 && index < lobeIds.length) {
              setSelectedLobe(lobeIds[index]);
            }
          });
        });
      },
      error: () => {
        console.error('Sketchfab API error');
      },
      autostart: 1,
      ui_theme: 'dark',
      annotations_visible: 1,
      transparent: 1,
      double_click: 0
    });
  }, []);

  const handleLobeSelect = (id: string) => {
    setSelectedLobe(id);
    if (apiRef.current && isApiReady) {
      const lobeIds = ['Frontal Lobe', 'Parietal Lobe', 'Temporal Lobe', 'Occipital Lobe', 'Cerebellum', 'Brainstem'];
      const index = lobeIds.indexOf(id);
      if (index !== -1) {
        apiRef.current.gotoAnnotation(index);
      }
    }
  };

  return (
    <div className="relative w-full h-screen bg-[#f8f9fa] overflow-hidden font-sans text-stone-800">
      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full p-8 z-10 pointer-events-none flex justify-between items-start">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-2"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-500/10 rounded-lg border border-rose-500/20">
              <BrainIcon className="w-6 h-6 text-rose-600" />
            </div>
            <h1 className="text-3xl font-light tracking-tight uppercase italic text-stone-900">
              Hjärnans <span className="text-rose-600 font-bold">Lober</span>
            </h1>
          </div>
          <p className="text-stone-500 text-sm max-w-xs leading-relaxed">
            Interaktiv 3D-guide. Klicka på loberna i modellen eller välj i listan för att lära dig mer.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4 items-end pointer-events-auto"
        >
          {/* Legend / Interactive List */}
          <div className="bg-white/90 backdrop-blur-xl border border-stone-200 p-5 rounded-3xl flex flex-col gap-4 shadow-2xl max-w-[260px]">
            <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-stone-400 font-bold">
              <Activity className="w-4 h-4 text-rose-500" />
              Utforska Anatomin
            </div>
            <div className="flex flex-col gap-2">
              {Object.entries(LOBE_INFO).map(([id, info]) => (
                <button
                  key={id}
                  onClick={() => handleLobeSelect(id)}
                  className={`flex items-center gap-3 p-2 rounded-xl transition-all text-left group ${
                    selectedLobe === id 
                    ? 'bg-stone-100 ring-1 ring-stone-200' 
                    : 'hover:bg-stone-50'
                  }`}
                >
                  <div className={`w-3 h-3 rounded-full shrink-0 shadow-sm ${info.color}`} />
                  <span className="text-[12px] font-semibold text-stone-600 group-hover:text-stone-900 transition-colors">
                    {info.title.split(' (')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <a 
            href="https://sketchfab.com/3d-models/lobes-of-the-brain-c1518abfd4d64539b0cf093716e25d4c"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/80 backdrop-blur-md border border-stone-200 p-4 rounded-2xl flex items-center gap-3 shadow-lg hover:bg-white transition-colors text-xs font-semibold text-stone-500"
          >
            <ExternalLink className="w-4 h-4 text-rose-500" />
            <span>Källa: Sketchfab</span>
          </a>
        </motion.div>
      </div>

      {/* Info Panel */}
      <AnimatePresence>
        {selectedLobe && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="absolute left-8 top-1/2 -translate-y-1/2 z-20 w-[400px] pointer-events-auto"
          >
            <div className="bg-white/95 backdrop-blur-2xl border border-stone-200 rounded-[40px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.15)] overflow-hidden">
              <div className={`h-2 w-full ${LOBE_INFO[selectedLobe as keyof typeof LOBE_INFO].color}`} />
              <div className="p-8 flex flex-col gap-6">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-bold">Anatomisk Del</span>
                    <h2 className="text-2xl font-bold text-stone-900 leading-tight">
                      {LOBE_INFO[selectedLobe as keyof typeof LOBE_INFO].title}
                    </h2>
                  </div>
                  <button 
                    onClick={() => setSelectedLobe(null)}
                    className="p-2 hover:bg-stone-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-stone-400" />
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex gap-4 items-start">
                    <div className="p-2 bg-stone-50 rounded-lg">
                      <BookOpen className="w-4 h-4 text-stone-500" />
                    </div>
                    <p className="text-sm text-stone-600 leading-relaxed italic">
                      {LOBE_INFO[selectedLobe as keyof typeof LOBE_INFO].description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-stone-400 font-bold">
                      <Zap className="w-3 h-3 text-rose-500" />
                      Huvudfunktioner
                    </div>
                    <ul className="grid grid-cols-1 gap-2">
                      {LOBE_INFO[selectedLobe as keyof typeof LOBE_INFO].functions.map((func, i) => (
                        <li key={i} className="flex items-center gap-3 text-[13px] text-stone-700 font-medium">
                          <div className="w-1 h-1 rounded-full bg-stone-300" />
                          {func}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-2 p-4 bg-stone-50 rounded-2xl border border-stone-100">
                    <div className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-1">Varför är den viktig?</div>
                    <p className="text-[13px] text-stone-600 font-medium leading-relaxed">
                      {LOBE_INFO[selectedLobe as keyof typeof LOBE_INFO].benefit}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Scene - Sketchfab Embed */}
      <div className="w-full h-full">
        <iframe 
          ref={iframeRef}
          id="sketchfab-iframe"
          title="Lobes of the Brain" 
          className="w-full h-full border-0"
          allowFullScreen 
          allow="autoplay; fullscreen; xr-spatial-tracking" 
          src=""
        />
      </div>

      {/* Bottom Label */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-bold"
        >
          Interaktiv Anatomisk Guide • ERC Model
        </motion.div>
      </div>
    </div>
  );
}
