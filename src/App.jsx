import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bot,
  BrainCircuit,
  CalendarClock,
  Eye,
  FolderArchive,
  Mic,
  Paperclip,
  Sparkles,
  Upload,
  Waves,
} from 'lucide-react'
import { Tldraw } from 'tldraw'
import 'tldraw/tldraw.css'

const dropZoneItems = [
  { id: 'images', label: 'Images', icon: Upload, accept: 'image/*' },
  { id: 'pdfs', label: 'PDFs', icon: Paperclip, accept: '.pdf,application/pdf' },
  { id: 'voice', label: 'Voice Notes', icon: Mic, accept: 'audio/*' },
]

const agentSeedCards = [
  { title: 'Grocery List', body: 'Eggs\nSpinach\nCoffee Beans\nChili Crisp', color: 'violet' },
  { title: 'Calendar Widget', body: '11:00 Design Sync\n14:30 Supplier Call\n19:00 Yoga', color: 'cyan' },
]

export default function App() {
  const [visionMode, setVisionMode] = useState(true)
  const [autoOrganize, setAutoOrganize] = useState(false)
  const [uploads, setUploads] = useState([])
  const [editor, setEditor] = useState(null)

  const statusText = useMemo(() => {
    if (visionMode && autoOrganize) return 'Agents synchronized'
    if (visionMode) return 'Vision mode listening'
    if (autoOrganize) return 'Auto-organize standing by'
    return 'Manual control active'
  }, [visionMode, autoOrganize])

  const handleMount = (mountedEditor) => {
    setEditor(mountedEditor)
    mountedEditor.user.updateUserPreferences({ colorScheme: 'dark' })

    const existing = mountedEditor.getCurrentPageShapes()
    if (existing.length > 0) return

    mountedEditor.createShapes([
      {
        id: 'seed-grocery',
        type: 'note',
        x: 120,
        y: 140,
        props: {
          color: 'violet',
          text: `${agentSeedCards[0].title}\n${agentSeedCards[0].body}`,
        },
      },
      {
        id: 'seed-calendar',
        type: 'note',
        x: 420,
        y: 120,
        props: {
          color: 'cyan',
          text: `${agentSeedCards[1].title}\n${agentSeedCards[1].body}`,
        },
      },
      {
        id: 'seed-banner',
        type: 'text',
        x: 180,
        y: 40,
        props: {
          color: 'violet',
          text: 'Nexus-OS Command Board',
          size: 'l',
        },
      },
    ])
  }

  const snapToGrid = (activeEditor) => {
    const shapes = activeEditor.getCurrentPageShapes()
    const grid = 220
    const updates = shapes.map((shape, index) => ({
      id: shape.id,
      type: shape.type,
      x: 100 + (index % 4) * grid,
      y: 100 + Math.floor(index / 4) * grid,
    }))
    activeEditor.updateShapes(updates)
  }

  useEffect(() => {
    if (!editor) return
    editor.user.updateUserPreferences({ colorScheme: 'dark' })
    if (autoOrganize) snapToGrid(editor)
  }, [autoOrganize, editor])

  return (
    <div className="relative h-screen w-screen overflow-hidden text-white">
      <div className="pointer-events-none absolute inset-0 z-0 bg-obsidian-950" />
      <div className="absolute inset-0">
        <Tldraw
          inferDarkMode
          onMount={(editor) => {
            handleMount(editor)
            if (autoOrganize) snapToGrid(editor)
          }}
        />
      </div>

      <header className="pointer-events-none absolute left-4 right-4 top-4 z-40 flex items-center justify-between gap-3">
        <div className="glass pointer-events-auto rounded-2xl px-4 py-3">
          <p className="text-xs uppercase tracking-[0.2em] text-neon-cyan">Nexus-OS</p>
          <h1 className="text-sm font-semibold md:text-lg">Floating Command Center</h1>
        </div>
        <div className="glass pointer-events-auto flex items-center gap-3 rounded-full px-4 py-2 text-xs md:text-sm">
          <motion.span
            className="h-2.5 w-2.5 rounded-full bg-neon-cyan"
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.15, 0.8] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <Waves size={16} className="text-neon-cyan" />
          <span>Live Pulse · {statusText}</span>
        </div>
      </header>

      <aside className="glass absolute bottom-4 left-4 z-40 w-[calc(100%-2rem)] rounded-2xl p-4 md:top-24 md:w-80">
        <div className="mb-3 flex items-center gap-2">
          <Bot size={18} className="text-neon-violet" />
          <h2 className="text-sm font-semibold">Agent Sidebar</h2>
        </div>
        <div className="space-y-2 text-xs md:text-sm">
          <Toggle label="Vision Mode" icon={Eye} enabled={visionMode} onChange={setVisionMode} />
          <Toggle
            label="Auto-Organize"
            icon={BrainCircuit}
            enabled={autoOrganize}
            onChange={setAutoOrganize}
          />
        </div>
        <div className="mt-4 space-y-2">
          {agentSeedCards.map((card) => (
            <div key={card.title} className="rounded-xl border border-white/10 bg-black/20 p-3 text-xs">
              <div className="mb-1 flex items-center gap-1.5 text-neon-rose">
                {card.title.includes('Calendar') ? <CalendarClock size={14} /> : <Sparkles size={14} />}
                <p className="font-medium">{card.title}</p>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-white/80">{card.body}</pre>
            </div>
          ))}
        </div>
      </aside>

      <section className="glass absolute bottom-4 right-4 z-40 w-[calc(100%-2rem)] rounded-2xl p-4 md:top-24 md:w-80">
        <div className="mb-3 flex items-center gap-2">
          <FolderArchive size={18} className="text-neon-cyan" />
          <h2 className="text-sm font-semibold">Vault</h2>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {dropZoneItems.map((item) => (
            <label
              key={item.id}
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-neon-violet/40 bg-obsidian-800/40 p-2 text-center text-[11px]"
            >
              <item.icon size={16} className="mb-1 text-neon-violet" />
              {item.label}
              <input
                type="file"
                accept={item.accept}
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (!file) return
                  setUploads((prev) => [file.name, ...prev].slice(0, 5))
                }}
              />
            </label>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-white/10 bg-black/25 p-2 text-xs text-white/70">
          <p className="mb-1 font-medium text-white/90">Drop Zone Activity</p>
          {uploads.length === 0 ? (
            <p>No files yet. Add media to simulate multi-modal context.</p>
          ) : (
            <ul className="space-y-1">
              {uploads.map((file) => (
                <li key={file}>• {file}</li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}

function Toggle({ label, icon: Icon, enabled, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange((prev) => !prev)}
      className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3 py-2"
    >
      <span className="flex items-center gap-2">
        <Icon size={15} className="text-neon-cyan" />
        {label}
      </span>
      <span
        className={`h-5 w-9 rounded-full p-0.5 transition ${enabled ? 'bg-neon-violet' : 'bg-white/20'}`}
      >
        <span
          className={`block h-4 w-4 rounded-full bg-white transition ${enabled ? 'translate-x-4' : ''}`}
        />
      </span>
    </button>
  )
}
