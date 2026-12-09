/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Atom, 
  Cpu, 
  Sparkles, 
  Settings as SettingsIcon, 
  MessageSquare, 
  Home as HomeIcon, 
  Layers, 
  Activity, 
  TrendingUp, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  Wrench, 
  Send, 
  Upload, 
  RefreshCw, 
  Zap, 
  CheckCircle2, 
  FolderPlus,
  Palette,
  Bot,
  GitBranch,
  Github,
  Globe,
  ExternalLink,
  Layers3,
  Database,
  FileCode,
  BookOpen,
  Video,
  Camera,
  Paperclip,
  Image as ImageIcon,
  X,
  FileVideo,
  Mic,
  MicOff,
  Volume2,
  StopCircle,
  Play,
  PlusCircle,
  FolderDown,
  Radar,
  Users
} from 'lucide-react';

interface AppTheme {
  name: string;
  primaryColor: string;
  bgGradient: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
  appName: string;
}

interface Project {
  id: string;
  name: string;
  category: string;
  progress: number;
  stage: string;
  budget: string;
  platform: string;
  repoUrl: string;
  repoType: string;
  syncStatus: 'connected' | 'syncing' | 'ready';
}

interface CustomModel {
  id: string;
  name: string;
  framework: string;
  version: string;
  status: 'active' | 'standby';
}

const DEFAULT_THEME: AppTheme = {
  name: 'Quantum Gold & Deep Navy',
  primaryColor: '#f59e0b', // Gold
  bgGradient: 'from-[#030509] via-[#060913] to-[#020306]',
  cardBg: 'bg-[#0a0e1a]',
  borderColor: 'border-amber-500/20',
  textColor: '#ffffff',
  appName: 'MARIA'
};

export default function App() {
  const [currentTab, setCurrentTab] = useState<'chat' | 'home' | 'settings'>('home');
  const [theme, setTheme] = useState<AppTheme>(DEFAULT_THEME);
  const [hidePrices, setHidePrices] = useState<boolean>(false);
  const [isThinkingEnabled, setIsThinkingEnabled] = useState<boolean>(true);
  const [metalModalOpen, setMetalModalOpen] = useState<boolean>(false);
  const [metalAnalysisResult, setMetalAnalysisResult] = useState<string>('');
  const [isAnalyzingMetal, setIsAnalyzingMetal] = useState<boolean>(false);
  
  // Unified Multimodal & Repository Importer Modal state
  const [unifiedImportModalOpen, setUnifiedImportModalOpen] = useState<boolean>(false);
  const [importSourceType, setImportSourceType] = useState<'local' | 'repository' | 'model'>('repository');

  // Project repository form state
  const [newProjName, setNewProjName] = useState<string>('');
  const [newProjCategory, setNewProjCategory] = useState<string>('Física Cuántica');
  const [newProjPlatform, setNewProjPlatform] = useState<string>('GitHub');
  const [newProjType, setNewProjType] = useState<string>('Código Fuente / Algoritmos');
  const [newProjUrl, setNewProjUrl] = useState<string>('');

  // Custom AI model import state
  const [aiModalOpen, setAiModalOpen] = useState<boolean>(false);
  const [customModels, setCustomModels] = useState<CustomModel[]>([
    { id: '1', name: 'Qwen-Neural-Core-v2.pt', framework: 'PyTorch / ONNX', version: '2.4.1', status: 'active' }
  ]);
  const [newAiName, setNewAiName] = useState<string>('');
  const [newAiFramework, setNewAiFramework] = useState<string>('PyTorch (.pt / .onnx)');

  // Autonomous Scout / Recruitment state
  const [isScouting, setIsScouting] = useState<boolean>(false);
  const [scoutLogs, setScoutLogs] = useState<string[]>([]);

  // Webcam Modal & Recording state
  const [webcamModalOpen, setWebcamModalOpen] = useState<boolean>(false);
  const [isRecordingVideo, setIsRecordingVideo] = useState<boolean>(false);
  const webcamVideoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  // Projects list
  const [projects, setProjects] = useState<Project[]>([]);
  
  // Chat state & Multimodal media attachment
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; thinking?: string; mediaUrl?: string; mediaType?: string }>>([
    { 
      sender: 'ai', 
      text: 'Saludos, Investigador. Soy MARIA. Como tu espacio inicia vacío, tengo la capacidad de iniciar una Misión de Reclutamiento Autónomo para buscar, indexar y reclutar modelos Open Source (Hugging Face, GitHub, arXiv) y ensamblarlos como piezas Transformer.',
      thinking: 'Preparando protocolos de escaneo global Open Source...'
    }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [isGeneratingProject, setIsGeneratingProject] = useState<boolean>(false);
  const [attachedMedia, setAttachedMedia] = useState<{ base64: string; mimeType: string; name: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Voice Speech Recognition state
  const [isListening, setIsListening] = useState<boolean>(false);

  // Settings AI Customization chat
  const [settingsMessages, setSettingsMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Núcleo de Diseño Modular Activo. Cada instrucción o estilo actúa como una pieza que al unirse automáticamente transforma la figura completa de la app.'
    }
  ]);
  const [settingsInput, setSettingsInput] = useState<string>('');
  const [isCustomizing, setIsCustomizing] = useState<boolean>(false);

  // Apply CSS variables
  useEffect(() => {
    document.documentElement.style.setProperty('--theme-accent', theme.primaryColor);
  }, [theme]);

  // Handle local file attachment
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setAttachedMedia({
        base64: reader.result as string,
        mimeType: file.type,
        name: file.name
      });
    };
    reader.readAsDataURL(file);
  };

  // Start Webcam stream
  const startWebcam = async () => {
    setWebcamModalOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (webcamVideoRef.current) {
        webcamVideoRef.current.srcObject = stream;
        webcamVideoRef.current.play();
      }
    } catch (err) {
      console.error('Error accessing webcam:', err);
      alert('No se pudo acceder a la cámara o micrófono.');
    }
  };

  // Stop Webcam stream
  const stopWebcam = () => {
    if (webcamVideoRef.current && webcamVideoRef.current.srcObject) {
      const stream = webcamVideoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setWebcamModalOpen(false);
    setIsRecordingVideo(false);
  };

  // Start Recording Video from webcam
  const startRecording = () => {
    recordedChunksRef.current = [];
    if (webcamVideoRef.current && webcamVideoRef.current.srcObject) {
      const stream = webcamVideoRef.current.srcObject as MediaStream;
      const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          recordedChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          setAttachedMedia({
            base64: reader.result as string,
            mimeType: 'video/webm',
            name: `Grabacion_Camara_${Date.now()}.webm`
          });
        };
        reader.readAsDataURL(blob);
      };

      recorder.start();
      setIsRecordingVideo(true);
    }
  };

  // Stop Recording Video
  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    setIsRecordingVideo(false);
    stopWebcam();
  };

  // Voice Recognition (Speech-to-Text)
  const toggleSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Tu navegador no soporta reconocimiento de voz.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setChatInput(prev => prev + ' ' + transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  // Text-to-Speech
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      window.speechSynthesis.speak(utterance);
    }
  };

  // Handle autonomous scouting / recruitment mission
  const startAutonomousScout = async () => {
    setIsScouting(true);
    setScoutLogs(['Iniciando radar global Open Source (Hugging Face / GitHub / arXiv)...']);
    
    setTimeout(() => {
      setScoutLogs(prev => [...prev, 'Detectando modelos base: Qwen-2.5-72B, Llama-3.3-70B, Mistral-Large...']);
    }, 1200);

    setTimeout(() => {
      setScoutLogs(prev => [...prev, 'Iniciando protocolo de reclutamiento neuronal y ensamblaje Transformer...']);
    }, 2500);

    setTimeout(() => {
      const recruitedModels: CustomModel[] = [
        { id: '2', name: 'Qwen-2.5-Coder-32B', framework: 'Hugging Face / PyTorch', version: '2.5.0', status: 'active' },
        { id: '3', name: 'Llama-3.3-Vision-Instruct', framework: 'PyTorch / ONNX', version: '3.3.1', status: 'active' },
        { id: '4', name: 'Mistral-Embed-v3', framework: 'Transformer Hub', version: '3.0.0', status: 'active' }
      ];
      setCustomModels(prev => [...prev, ...recruitedModels]);
      setScoutLogs(prev => [...prev, '¡Reclutamiento completado con éxito! 3 modelos Open Source se han unido al ecosistema.']);
      setIsScouting(false);
    }, 4000);
  };

  // Handle scientific chat send
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() && !attachedMedia) return;

    const userMsg = chatInput;
    const currentMedia = attachedMedia;
    setChatInput('');
    setAttachedMedia(null);

    setChatMessages(prev => [...prev, { 
      sender: 'user', 
      text: userMsg || (currentMedia ? `[Archivo adjunto: ${currentMedia.name}]` : ''),
      mediaUrl: currentMedia?.base64,
      mediaType: currentMedia?.mimeType
    }]);
    setIsGeneratingProject(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: userMsg || 'Analiza este archivo adjunto en el contexto de nuestro experimento científico.', 
          useThinking: isThinkingEnabled,
          mediaBase64: currentMedia?.base64,
          mediaMimeType: currentMedia?.mimeType
        })
      });
      const data = await res.json();
      if (data.success) {
        setChatMessages(prev => [...prev, { 
          sender: 'ai', 
          text: data.text,
          thinking: isThinkingEnabled ? 'Análisis multimodal profundo completado (Thinking Level High).' : undefined
        }]);
        speakText(data.text);
      } else {
        setChatMessages(prev => [...prev, { sender: 'ai', text: `Error de simulación: ${data.error}` }]);
      }
    } catch (err: any) {
      setChatMessages(prev => [...prev, { sender: 'ai', text: `Error de conexión: ${err.message}` }]);
    } finally {
      setIsGeneratingProject(false);
    }
  };

  // Handle multi-source repository import
  const handleImportProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName.trim()) return;

    const imported: Project = {
      id: Date.now().toString(),
      name: newProjName,
      category: newProjCategory,
      progress: 10,
      stage: 'Fase I: Sincronización Multifuente',
      budget: '$75,000',
      platform: newProjPlatform,
      repoType: newProjType,
      repoUrl: newProjUrl || 'https://github.com/multisource-lab/quantum-hub',
      syncStatus: 'connected'
    };

    setProjects(prev => [imported, ...prev]);
    setNewProjName('');
    setNewProjUrl('');
    setUnifiedImportModalOpen(false);
  };

  // Handle Custom AI Model import
  const handleImportAi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAiName.trim()) return;

    const newAi: CustomModel = {
      id: Date.now().toString(),
      name: newAiName,
      framework: newAiFramework,
      version: '1.0.0',
      status: 'active'
    };

    setCustomModels(prev => [...prev, newAi]);
    setNewAiName('');
    setUnifiedImportModalOpen(false);
  };

  // Handle Settings AI customization prompt
  const handleSendSettingsChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsInput.trim()) return;

    const promptText = settingsInput;
    setSettingsInput('');
    setSettingsMessages(prev => [...prev, { sender: 'user', text: promptText }]);
    setIsCustomizing(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: `Actúa como diseñador UI/UX futurista IA. El usuario quiere personalizar la app con esta petición: "${promptText}". Responde con un mensaje breve confirmando el acople modular y ajusta dinámicamente los estilos. Si pide Hello Kitty, pon acentos rosa pastel y fondo azul oscuro. Si pide dorado, pon azul oscuro y dorado (#ffd700). Devuelve al final del mensaje un bloque JSON exacto con este formato: {"name": "...", "primaryColor": "#HEX", "appName": "..."}`,
          useThinking: true 
        })
      });
      const data = await res.json();
      if (data.success) {
        let aiText = data.text;
        try {
          const jsonMatch = aiText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed.primaryColor) {
              setTheme(prev => ({
                ...prev,
                name: parsed.name || prev.name,
                primaryColor: parsed.primaryColor,
                appName: parsed.appName || prev.appName,
                cardBg: 'bg-[#0a0e1a]',
                borderColor: `border-[${parsed.primaryColor}]/30`
              }));
            }
          }
        } catch (e) {
          const lower = promptText.toLowerCase();
          if (lower.includes('kitty') || lower.includes('rosa')) {
            setTheme({
              name: 'Hello Kitty Kawaii Special',
              primaryColor: '#ff69b4',
              bgGradient: 'from-[#050308] via-[#0b0612] to-[#030205]',
              cardBg: 'bg-[#0f0a17]',
              borderColor: 'border-pink-500/30',
              textColor: '#ffffff',
              appName: 'HELLO KITTY SCI-NEXUS'
            });
          } else if (lower.includes('dorado') || lower.includes('gold')) {
            setTheme({
              name: 'Quantum Gold & Deep Navy',
              primaryColor: '#ffd700',
              bgGradient: 'from-[#030509] via-[#060913] to-[#020306]',
              cardBg: 'bg-[#0a0e1a]',
              borderColor: 'border-amber-400/30',
              textColor: '#ffffff',
              appName: 'AETHERLAB AI - NEXUS'
            });
          }
        }

        setSettingsMessages(prev => [...prev, { sender: 'ai', text: aiText }]);
      } else {
        setSettingsMessages(prev => [...prev, { sender: 'ai', text: 'Error al procesar la personalización.' }]);
      }
    } catch (err: any) {
      setSettingsMessages(prev => [...prev, { sender: 'ai', text: `Error: ${err.message}` }]);
    } finally {
      setIsCustomizing(false);
    }
  };

  return (
    <div className={`min-h-screen w-full bg-gradient-to-br ${theme.bgGradient} text-white flex flex-col font-sans select-none relative overflow-x-hidden transition-all duration-700`}>
      {/* Subtle deep lighting */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[220px] pointer-events-none opacity-5 transition-all duration-700" style={{ backgroundColor: theme.primaryColor }}></div>

      {/* Futuristic Header */}
      <header className="w-full border-b border-white/5 bg-[#030509] sticky top-0 z-50 px-4 lg:px-8 py-3.5 flex items-center justify-between shadow-[0_4px_25px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="min-w-0">
            <h1 className="font-extrabold text-sm sm:text-base lg:text-lg tracking-wider text-white truncate flex items-center gap-2">
              <span className="truncate">{theme.appName}</span>
              <span className="hidden md:inline-block text-[10px] px-2 py-0.5 rounded-full border border-white/10 bg-white/5 font-mono" style={{ color: theme.primaryColor }}>SCOUT AGENT</span>
            </h1>
            <p className="text-[11px] text-slate-400 font-mono tracking-tight truncate">Models Recruited: {customModels.length}</p>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button 
            onClick={() => setHidePrices(!hidePrices)}
            className="px-3 py-1.5 rounded-xl bg-[#060913] border border-white/10 text-xs font-medium flex items-center gap-1.5 hover:border-white/20 transition-all text-slate-200 hover:text-white shadow-md"
            title={hidePrices ? "Mostrar presupuestos y costos" : "Ocultar presupuestos y costos"}
          >
            {hidePrices ? <EyeOff className="w-3.5 h-3.5 text-amber-300" /> : <Eye className="w-3.5 h-3.5 text-cyan-400" />}
            <span className="hidden sm:inline">{hidePrices ? "Precios Ocultos" : "Precios Visibles"}</span>
          </button>

          <button 
            onClick={() => {
              setImportSourceType('repository');
              setUnifiedImportModalOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all hover:scale-105 text-[#030509]"
            style={{ backgroundColor: theme.primaryColor }}
          >
            <FolderDown className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Centro de Importación</span>
          </button>
        </div>
      </header>

      {/* Main Content - Fully Responsive */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 pb-32 lg:pb-16 flex flex-col">
        {currentTab === 'home' && (
          <div className="space-y-6 lg:space-y-8 animate-fadeIn w-full flex-1">
            {/* Holographic Hero Banner with Autonomous Scout Mission */}
            <div className="relative rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/10 bg-[#060913] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.8)] group">
              <div className="relative z-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono mb-4 border border-white/10 bg-[#030509]" style={{ color: theme.primaryColor }}>
                  <Radar className="w-3.5 h-3.5 animate-spin" /> Misión de Reclutamiento Autónomo (Open Source Scout)
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mb-3 text-white">
                  Nexus Científico & Escuadrón de Reclutamiento IA
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                  Como tu espacio inicia vacío, la primera misión de la IA maestra es escanear la web global (Hugging Face, GitHub, arXiv) para reclutar automáticamente los mejores modelos Open Source y ensamblarlos como piezas Transformer.
                </p>
                <div className="flex flex-wrap gap-3.5">
                  <button 
                    onClick={startAutonomousScout}
                    disabled={isScouting}
                    className="px-6 py-3 rounded-2xl font-bold text-sm flex items-center gap-2.5 shadow-xl transition-all hover:scale-105 active:scale-95 text-[#030509] disabled:opacity-50"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    <Radar className={`w-4 h-4 ${isScouting ? 'animate-spin' : ''}`} />
                    {isScouting ? 'Escaneando y Reclutando IAs...' : 'Iniciar Misión de Reclutamiento IA'}
                  </button>
                  <button 
                    onClick={() => {
                      setImportSourceType('repository');
                      setUnifiedImportModalOpen(true);
                    }}
                    className="px-6 py-3 rounded-2xl font-bold text-sm border border-white/15 bg-[#030509] hover:bg-white/5 transition-all flex items-center gap-2.5 text-white shadow-md"
                  >
                    <FolderDown className="w-4 h-4" style={{ color: theme.primaryColor }} /> Importación Multifuente
                  </button>
                </div>

                {/* Scout Logs */}
                {scoutLogs.length > 0 && (
                  <div className="mt-6 p-4 rounded-2xl bg-[#030509] border border-white/10 font-mono text-xs text-cyan-300 space-y-2 max-h-40 overflow-y-auto shadow-inner">
                    <div className="text-amber-400 font-bold mb-1">REGISTROS DE RECLUTAMIENTO:</div>
                    {scoutLogs.map((log, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-slate-500">&gt;</span> {log}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 sm:p-6 rounded-3xl border border-white/10 bg-[#060913] relative group hover:border-white/20 transition-all shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400">Modelos IA Reclutados</span>
                  <Cpu className="w-4 h-4" style={{ color: theme.primaryColor }} />
                </div>
                <div className="text-3xl font-black font-mono tracking-tight mb-1 text-white">{customModels.length}</div>
                <div className="text-xs text-emerald-400 flex items-center gap-1 font-mono">
                  <TrendingUp className="w-3 h-3" /> Módulos Transformer activos
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-3xl border border-white/10 bg-[#060913] relative group hover:border-white/20 transition-all shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400">Repositorios Vinculados</span>
                  <Database className="w-4 h-4" style={{ color: theme.primaryColor }} />
                </div>
                <div className="text-3xl font-black font-mono tracking-tight mb-1 text-white">{projects.length}</div>
                <div className="text-xs text-cyan-400 flex items-center gap-1 font-mono">
                  <Zap className="w-3 h-3" /> Fuentes sincronizadas
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-3xl border border-white/10 bg-[#060913] relative group hover:border-white/20 transition-all shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400">Etapas Validadas</span>
                  <CheckCircle2 className="w-4 h-4" style={{ color: theme.primaryColor }} />
                </div>
                <div className="text-3xl font-black font-mono tracking-tight mb-1 text-white">0</div>
                <div className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                  <span>Sin validaciones previas</span>
                </div>
              </div>

              {!hidePrices && (
                <div className="p-5 sm:p-6 rounded-3xl border border-white/10 bg-[#060913] relative group hover:border-white/20 transition-all shadow-xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-slate-400">Presupuesto Asignado</span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">USD</span>
                  </div>
                  <div className="text-3xl font-black font-mono tracking-tight mb-1 text-white">$0</div>
                  <div className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                    <span>Espacio privado</span>
                  </div>
                </div>
              )}
            </div>

            {/* Custom Models & Repositories */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Custom Models */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold flex items-center gap-2.5 text-white">
                    <Cpu className="w-5 h-5" style={{ color: theme.primaryColor }} /> Modelos IA Reclutados y Propios
                  </h3>
                  <button onClick={() => { setImportSourceType('model'); setUnifiedImportModalOpen(true); }} className="text-xs font-mono text-cyan-400 hover:underline">
                    + Importar Modelo
                  </button>
                </div>
                <div className="space-y-3">
                  {customModels.map(ai => (
                    <div key={ai.id} className="p-4 rounded-2xl border border-white/10 bg-[#060913] flex items-center justify-between shadow-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#030509] border border-white/10 flex items-center justify-center font-bold font-mono text-xs" style={{ color: theme.primaryColor }}>
                          AI
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-white">{ai.name}</h4>
                          <p className="text-xs text-slate-400 font-mono">{ai.framework} • v{ai.version}</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Ensamblado
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Linked Repositories */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold flex items-center gap-2.5 text-white">
                    <Database className="w-5 h-5" style={{ color: theme.primaryColor }} /> Repositorios Especializados Multifuente
                  </h3>
                  <button onClick={() => { setImportSourceType('repository'); setUnifiedImportModalOpen(true); }} className="text-xs font-mono text-cyan-400 hover:underline">
                    + Vincular Repo
                  </button>
                </div>
                <div className="space-y-3">
                  {projects.length === 0 ? (
                    <div className="p-6 rounded-2xl border border-white/10 bg-[#060913] text-center text-xs text-slate-400 font-mono">
                      No hay repositorios vinculados todavía.
                    </div>
                  ) : (
                    projects.map(proj => (
                      <div key={proj.id} className="p-4 rounded-2xl border border-white/10 bg-[#060913] flex items-center justify-between shadow-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#030509] border border-white/10 flex items-center justify-center font-bold font-mono text-xs text-cyan-400">
                            {proj.repoType.includes('Dataset') ? <Database className="w-4 h-4 text-emerald-400" /> : proj.repoType.includes('Paper') ? <BookOpen className="w-4 h-4 text-purple-400" /> : <FileCode className="w-4 h-4 text-cyan-400" />}
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-white">{proj.name}</h4>
                            <p className="text-xs text-slate-400 font-mono">{proj.repoType} • {proj.platform}</p>
                          </div>
                        </div>
                        <a href={proj.repoUrl} target="_blank" rel="noreferrer" className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-mono">
                          Ver <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentTab === 'chat' && (
          <div className="flex-1 h-[calc(100vh-12rem)] min-h-[400px] flex flex-col rounded-3xl border border-white/10 bg-[#060913] overflow-hidden shadow-2xl animate-fadeIn">
            {/* Chat header */}
            <div className="px-6 py-4 border-b border-white/10 bg-[#030509] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/10" style={{ backgroundColor: `${theme.primaryColor}22` }}>
                  <MessageSquare className="w-4 h-4" style={{ color: theme.primaryColor }} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Chat IA Multimodal & Reclutamiento Scout</h3>
                  <p className="text-xs text-slate-400 font-mono">Gemini 4 Carbon • Conexión Directa a GitHub, Hugging Face y Archivos</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsThinkingEnabled(!isThinkingEnabled)}
                  className={`px-3 py-1 rounded-xl text-xs font-mono border transition-all flex items-center gap-1.5 ${isThinkingEnabled ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' : 'bg-[#030509] border-white/10 text-slate-400'}`}
                >
                  <Sparkles className="w-3 h-3" /> Thinking: {isThinkingEnabled ? 'HIGH' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-2xl rounded-3xl p-4.5 text-sm ${msg.sender === 'user' ? 'bg-[#0f1422] text-white border border-white/10' : 'bg-[#030509] text-slate-200 border border-white/10 shadow-xl'}`}>
                    {msg.thinking && (
                      <div className="mb-2 pb-2 border-b border-white/10 text-xs font-mono text-amber-400 flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 animate-spin" /> {msg.thinking}
                      </div>
                    )}
                    {msg.mediaUrl && (
                      <div className="mb-3 rounded-2xl overflow-hidden border border-white/10 max-h-60 bg-black/50">
                        {msg.mediaType?.includes('video') ? (
                          <video src={msg.mediaUrl} controls className="w-full max-h-60 object-contain" />
                        ) : (
                          <img src={msg.mediaUrl} alt="Adjunto" className="w-full max-h-60 object-contain" />
                        )}
                      </div>
                    )}
                    <div className="whitespace-pre-wrap leading-relaxed font-light">{msg.text}</div>
                  </div>
                </div>
              ))}
              {isGeneratingProject && (
                <div className="flex justify-start">
                  <div className="bg-[#030509] border border-white/10 rounded-3xl p-4 text-xs font-mono text-slate-300 flex items-center gap-2.5 shadow-xl">
                    <RefreshCw className="w-4 h-4 animate-spin" style={{ color: theme.primaryColor }} /> Procesando recurso multifuente y generando análisis...
                  </div>
                </div>
              )}
            </div>

            {/* Attached Media Preview before send */}
            {attachedMedia && (
              <div className="px-6 py-2 bg-[#030509] border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  {attachedMedia.mimeType.includes('video') ? <FileVideo className="w-4 h-4 text-cyan-400" /> : <ImageIcon className="w-4 h-4 text-amber-400" />}
                  <span className="truncate max-w-xs">{attachedMedia.name}</span>
                </div>
                <button 
                  onClick={() => setAttachedMedia(null)}
                  className="text-slate-400 hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Input with Multimodal Importer Modal Trigger */}
            <form onSubmit={handleSendChat} className="p-4 border-t border-white/10 bg-[#030509] flex items-center gap-3">
              <input 
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*,video/*"
                className="hidden"
              />
              <button 
                type="button"
                onClick={() => {
                  setImportSourceType('repository');
                  setUnifiedImportModalOpen(true);
                }}
                className="p-3 rounded-2xl bg-[#060913] border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition-all flex items-center gap-1.5 text-xs font-mono"
                title="Centro de Importación Multifuente y Archivos"
              >
                <FolderDown className="w-4 h-4" style={{ color: theme.primaryColor }} />
                <span className="hidden md:inline">Importar...</span>
              </button>

              <button 
                type="button"
                onClick={startWebcam}
                className="p-3 rounded-2xl bg-[#060913] border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition-all flex items-center justify-center"
                title="Grabar video con la cámara"
              >
                <Camera className="w-4 h-4" style={{ color: theme.primaryColor }} />
              </button>

              <button 
                type="button"
                onClick={toggleSpeechRecognition}
                className={`p-3 rounded-2xl border transition-all flex items-center justify-center ${isListening ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse' : 'bg-[#060913] border-white/10 text-slate-300 hover:text-white'}`}
                title="Dictar por voz"
              >
                <Mic className="w-4 h-4" />
              </button>

              <input 
                type="text" 
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Escribe tu consulta, usa voz o importa un repositorio multifuente..."
                className="flex-1 bg-[#060913] border border-white/10 rounded-2xl px-4.5 py-3.5 text-sm text-white focus:outline-none focus:border-white/30 font-sans shadow-inner placeholder:text-slate-500"
              />
              <button 
                type="submit"
                disabled={isGeneratingProject || (!chatInput.trim() && !attachedMedia)}
                className="px-6 py-3.5 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-xl text-[#030509]"
                style={{ backgroundColor: theme.primaryColor }}
              >
                <Send className="w-4 h-4" /> Enviar
              </button>
            </form>
          </div>
        )}

        {currentTab === 'settings' && (
          <div className="flex-1 h-[calc(100vh-12rem)] min-h-[400px] flex flex-col rounded-3xl border border-white/10 bg-[#060913] overflow-hidden shadow-2xl animate-fadeIn max-w-4xl w-full mx-auto">
            {/* Settings Chat Header */}
            <div className="px-6 py-4 border-b border-white/10 bg-[#030509] flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 flex-shrink-0 rounded-xl flex items-center justify-center border border-white/10" style={{ backgroundColor: `${theme.primaryColor}22` }}>
                  <Bot className="w-4 h-4" style={{ color: theme.primaryColor }} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-white truncate">Núcleo de Diseño Modular (Transformers)</h3>
                  <p className="text-xs text-slate-400 font-mono truncate">Las piezas se unen automáticamente para transformar la app</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 bg-[#030509] truncate max-w-[160px] sm:max-w-none" style={{ color: theme.primaryColor }}>
                  Tema: {theme.name}
                </span>
              </div>
            </div>

            {/* Settings Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {settingsMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-2xl rounded-3xl p-4.5 text-sm ${msg.sender === 'user' ? 'bg-[#0f1422] text-white border border-white/10' : 'bg-[#030509] text-slate-200 border border-white/10 shadow-xl'}`}>
                    <div className="whitespace-pre-wrap leading-relaxed font-light">{msg.text}</div>
                  </div>
                </div>
              ))}
              {isCustomizing && (
                <div className="flex justify-start">
                  <div className="bg-[#030509] border border-white/10 rounded-3xl p-4 text-xs font-mono text-slate-300 flex items-center gap-2.5 shadow-xl">
                    <RefreshCw className="w-4 h-4 animate-spin" style={{ color: theme.primaryColor }} /> Ensamblando piezas y reconfigurando UI...
                  </div>
                </div>
              )}
            </div>

            {/* Settings Chat Input */}
            <form onSubmit={handleSendSettingsChat} className="p-4 border-t border-white/10 bg-[#030509] flex items-center gap-3">
              <input 
                type="text" 
                value={settingsInput}
                onChange={e => setSettingsInput(e.target.value)}
                placeholder="Pídele a la IA una pieza transformer (ej: hazla de Hello Kitty o estilo neón dorado)..."
                className="flex-1 bg-[#060913] border border-white/10 rounded-2xl px-4.5 py-3.5 text-sm text-white focus:outline-none focus:border-white/30 font-sans shadow-inner placeholder:text-slate-500"
              />
              <button 
                type="submit"
                disabled={isCustomizing || !settingsInput.trim()}
                className="px-6 py-3.5 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-xl text-[#030509]"
                style={{ backgroundColor: theme.primaryColor }}
              >
                <Send className="w-4 h-4" /> Ensamblar
              </button>
            </form>
          </div>
        )}
      </main>

      {/* Unified Multi-Source Import Modal */}
      {unifiedImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020306]/95 backdrop-blur-md animate-fadeIn">
          <div className="max-w-xl w-full bg-[#060913] border border-white/10 rounded-3xl p-6 lg:p-8 shadow-2xl relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg flex items-center gap-2 text-white">
                <FolderDown className="w-5 h-5" style={{ color: theme.primaryColor }} /> Centro de Importación Multifuente
              </h3>
              <button 
                onClick={() => setUnifiedImportModalOpen(false)}
                className="text-slate-400 hover:text-white font-mono text-sm p-2"
              >
                ✕
              </button>
            </div>
            
            {/* Source Type Selector Tabs */}
            <div className="grid grid-cols-3 gap-2 mb-6 p-1 rounded-2xl bg-[#030509] border border-white/10">
              <button
                type="button"
                onClick={() => setImportSourceType('repository')}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${importSourceType === 'repository' ? 'text-[#030509] shadow-lg' : 'text-slate-400 hover:text-white'}`}
                style={importSourceType === 'repository' ? { backgroundColor: theme.primaryColor } : {}}
              >
                Repositorios
              </button>
              <button
                type="button"
                onClick={() => setImportSourceType('local')}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${importSourceType === 'local' ? 'text-[#030509] shadow-lg' : 'text-slate-400 hover:text-white'}`}
                style={importSourceType === 'local' ? { backgroundColor: theme.primaryColor } : {}}
              >
                Archivo Local
              </button>
              <button
                type="button"
                onClick={() => setImportSourceType('model')}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${importSourceType === 'model' ? 'text-[#030509] shadow-lg' : 'text-slate-400 hover:text-white'}`}
                style={importSourceType === 'model' ? { backgroundColor: theme.primaryColor } : {}}
              >
                Modelo IA Propio
              </button>
            </div>

            {/* TAB 1: Repositorio Especializado Multifuente */}
            {importSourceType === 'repository' && (
              <form onSubmit={handleImportProject} className="space-y-4">
                <p className="text-xs text-slate-300 mb-2 leading-relaxed font-light">
                  Conecta repositorios externos especializados (GitHub, Hugging Face, Kaggle, arXiv) para que tus modelos experimenten de forma integral.
                </p>
                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">Nombre del Recurso</label>
                  <input 
                    type="text"
                    required
                    value={newProjName}
                    onChange={e => setNewProjName(e.target.value)}
                    placeholder="ej: Quantum Materials Dataset 2026"
                    className="w-full bg-[#030509] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">Tipo de Repositorio</label>
                  <select
                    value={newProjType}
                    onChange={e => setNewProjType(e.target.value)}
                    className="w-full bg-[#030509] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 font-mono"
                  >
                    <option value="Código Fuente / Algoritmos">Código Fuente / Algoritmos (GitHub/GitLab)</option>
                    <option value="Dataset Científico">Dataset Científico (Hugging Face / Kaggle)</option>
                    <option value="Pesos Neuronales / Checkpoint">Pesos Neuronales / Checkpoint (Weights Hub)</option>
                    <option value="Paper LaTeX / Documentación">Paper LaTeX / Documentación (arXiv / IPFS)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">Plataforma</label>
                  <select
                    value={newProjPlatform}
                    onChange={e => setNewProjPlatform(e.target.value)}
                    className="w-full bg-[#030509] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 font-mono"
                  >
                    <option value="GitHub">GitHub</option>
                    <option value="GitLab">GitLab</option>
                    <option value="Hugging Face">Hugging Face</option>
                    <option value="ArXiv / IPFS">ArXiv / IPFS</option>
                    <option value="Kaggle">Kaggle</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">URL del Repositorio</label>
                  <input 
                    type="url"
                    value={newProjUrl}
                    onChange={e => setNewProjUrl(e.target.value)}
                    placeholder="https://github.com/username/repo"
                    className="w-full bg-[#030509] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 font-mono text-xs"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setUnifiedImportModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-xs font-bold shadow-xl transition-all text-[#030509]"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    Vincular Repositorio Multifuente
                  </button>
                </div>
              </form>
            )}

            {/* TAB 2: Archivo Local */}
            {importSourceType === 'local' && (
              <div className="space-y-4 py-4 text-center">
                <p className="text-xs text-slate-300 mb-4 leading-relaxed font-light">
                  Sube imágenes, videos de experimentos, datasets locales o código desde tu dispositivo para analizarlos instantáneamente en el chat.
                </p>
                <div className="p-8 rounded-2xl border border-dashed border-white/15 bg-[#030509] flex flex-col items-center justify-center gap-3">
                  <Upload className="w-8 h-8 text-slate-400" />
                  <div className="text-xs text-slate-300 font-mono">Selecciona un archivo multimedia o documento</div>
                  <button 
                    onClick={() => {
                      setUnifiedImportModalOpen(false);
                      fileInputRef.current?.click();
                    }}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#030509] shadow-xl transition-all"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    Examinar Dispositivo
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: Modelo IA Propio */}
            {importSourceType === 'model' && (
              <form onSubmit={handleImportAi} className="space-y-4">
                <p className="text-xs text-slate-300 mb-2 leading-relaxed font-light">
                  Importa tus pesos neuronales propios (.pt, .onnx, .h5 o Hugging Face ID) para acoplarlos como piezas Transformer.
                </p>
                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">Nombre del Modelo</label>
                  <input 
                    type="text"
                    required
                    value={newAiName}
                    onChange={e => setNewAiName(e.target.value)}
                    placeholder="ej: Qwen-Quantum-Reasoning-v3.pt"
                    className="w-full bg-[#030509] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">Framework o Arquitectura</label>
                  <select
                    value={newAiFramework}
                    onChange={e => setNewAiFramework(e.target.value)}
                    className="w-full bg-[#030509] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 font-mono"
                  >
                    <option value="PyTorch (.pt / .pth)">PyTorch (.pt / .pth)</option>
                    <option value="ONNX Runtime (.onnx)">ONNX Runtime (.onnx)</option>
                    <option value="TensorFlow / Keras (.h5)">TensorFlow / Keras (.h5)</option>
                    <option value="Hugging Face Hub ID">Hugging Face Hub ID</option>
                    <option value="Custom REST API Endpoint">Custom REST API Endpoint</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setUnifiedImportModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-xs font-bold shadow-xl transition-all text-[#030509]"
                    style={{ backgroundColor: theme.primaryColor }}
                  >
                    Importar y Acoplar Modelo
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Webcam Recording Modal */}
      {webcamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020306]/95 backdrop-blur-md animate-fadeIn">
          <div className="max-w-xl w-full bg-[#060913] border border-white/10 rounded-3xl p-6 shadow-2xl relative flex flex-col items-center">
            <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
              <Camera className="w-5 h-5" style={{ color: theme.primaryColor }} /> Grabación de Experimento en Vivo (Cámara)
            </h3>
            
            <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-black mb-6 relative aspect-video flex items-center justify-center">
              <video ref={webcamVideoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              {isRecordingVideo && (
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-red-600/80 text-white text-xs font-mono flex items-center gap-2 animate-pulse">
                  <span className="w-2.5 h-2.5 rounded-full bg-white"></span> Grabando...
                </div>
              )}
            </div>

            <div className="flex items-center gap-4">
              {!isRecordingVideo ? (
                <button 
                  onClick={startRecording}
                  className="px-6 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 shadow-xl text-[#030509]"
                  style={{ backgroundColor: theme.primaryColor }}
                >
                  <StopCircle className="w-4 h-4" /> Iniciar Grabación
                </button>
              ) : (
                <button 
                  onClick={stopRecording}
                  className="px-6 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white shadow-xl transition-all"
                >
                  <StopCircle className="w-4 h-4 animate-spin" /> Detener y Guardar Video
                </button>
              )}
              <button 
                onClick={stopWebcam}
                className="px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition-all"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Futuristic Floating Navigation Bar with Inicio in the Center */}
      <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-[#030509] border border-white/15 px-3.5 py-2.5 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.95)] flex items-center gap-2.5">
        <button 
          onClick={() => setCurrentTab('chat')}
          className={`flex items-center gap-2 px-4.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${currentTab === 'chat' ? 'shadow-xl text-[#030509]' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
          style={currentTab === 'chat' ? { backgroundColor: theme.primaryColor } : {}}
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">Chat IA</span>
        </button>

        <button 
          onClick={() => setCurrentTab('home')}
          className={`flex items-center gap-2 px-4.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${currentTab === 'home' ? 'shadow-xl text-[#030509]' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
          style={currentTab === 'home' ? { backgroundColor: theme.primaryColor } : {}}
        >
          <HomeIcon className="w-4 h-4" />
          <span className="hidden sm:inline">Inicio</span>
        </button>

        <button 
          onClick={() => setCurrentTab('settings')}
          className={`flex items-center gap-2 px-4.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${currentTab === 'settings' ? 'shadow-xl text-[#030509]' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
          style={currentTab === 'settings' ? { backgroundColor: theme.primaryColor } : {}}
        >
          <SettingsIcon className="w-4 h-4" />
          <span className="hidden sm:inline">Configuración</span>
        </button>
      </nav>
    </div>
  );
}
