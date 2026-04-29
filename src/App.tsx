import { useState } from 'react'
import { TopBar } from './components/TopBar'
import { BranchCard } from './components/BranchCard'
import { BranchTree } from './components/BranchTree'
import { DimensionRow } from './components/DimensionRow'
import { SettingsPanel } from './components/SettingsPanel'
import { useGameLoop } from './hooks/useGameLoop'
import type { BranchId } from './types'

const BRANCH_IDS: BranchId[] = ['collapse', 'resonance', 'entropy', 'infinity']

export default function App() {
  const [expandedBranch, setExpandedBranch] = useState<BranchId | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useGameLoop()

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar onOpenSettings={() => setSettingsOpen(true)} />
      <div style={{ display: 'flex', flex: 1, gap: '1rem', padding: '1rem' }}>
        <aside style={{
          display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 220,
        }}>
          {BRANCH_IDS.map((id) => (
            <BranchCard
              key={id}
              branchId={id}
              onExpand={setExpandedBranch}
              isExpanded={expandedBranch === id}
            />
          ))}
        </aside>
        <main style={{
          flex: 1, background: 'var(--panel)', borderRadius: '8px',
          border: '1px solid var(--border)', padding: '1rem',
        }}>
          <h2 style={{
            marginBottom: '1rem', color: 'var(--text-dim)', fontSize: '0.75rem',
            textTransform: 'uppercase', letterSpacing: '0.1em',
          }}>
            Dimensions
          </h2>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((tier) => (
            <DimensionRow key={tier} tier={tier} />
          ))}
        </main>
      </div>
      {expandedBranch && (
        <BranchTree branchId={expandedBranch} onClose={() => setExpandedBranch(null)} />
      )}
      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  )
}