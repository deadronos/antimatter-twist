import React, { useState } from 'react'
import { useStore } from '../store'
import { exportSave, importSave } from '../utils/save'

interface SettingsPanelProps {
  isOpen: boolean
  onClose: () => void
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose }) => {
  const [tab, setTab] = useState<'general' | 'save'>('general')
  const exportData = useStore((s) => s)

  if (!isOpen) return null

  const handleExport = () => {
    try {
      const save: Parameters<typeof exportSave>[0] = {
        version: 1,
        timestamp: Date.now(),
        game: {
          antimatter: exportData.antimatter,
          dimensions: exportData.dimensions,
          galaxies: exportData.galaxies,
          dimensionBoosts: exportData.dimensionBoosts,
          tick: exportData.tick,
          isPaused: exportData.isPaused,
          lastTickTime: exportData.lastTickTime,
        },
        branch: {
          collapse: exportData.collapse,
          resonance: exportData.resonance,
          entropy: exportData.entropy,
          infinity: exportData.infinity,
        },
        meta: {
          infinityPoints: exportData.infinityPoints,
          totalPlayTime: exportData.totalPlayTime,
          totalBigCrunches: exportData.totalBigCrunches,
          autoSaveInterval: exportData.autoSaveInterval,
          lastSaveTime: exportData.lastSaveTime,
        },
      }
      const encoded = exportSave(save)
      navigator.clipboard.writeText(encoded)
      alert('Save copied to clipboard!')
    } catch {
      alert('Failed to export save')
    }
  }

  const handleImport = () => {
    const encoded = prompt('Paste your save data:')
    if (encoded) {
      try {
        const save = importSave(encoded)
        // Load into store — basic validation
        if (save && save.version === 1) {
          alert('Import not yet fully implemented — coming in Task 14')
        }
      } catch {
        alert('Invalid save data')
      }
    }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
    }}>
      <div style={{
        background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: '12px',
        width: 480, maxHeight: '80vh', overflow: 'hidden', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
          {(['general', 'save'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                flex: 1, padding: '0.75rem', background: 'transparent', border: 'none',
                color: tab === t ? 'var(--text)' : 'var(--text-dim)', cursor: 'pointer',
                borderBottom: tab === t ? '2px solid var(--infinity)' : '2px solid transparent',
                textTransform: 'capitalize', fontWeight: 600,
              }}
            >
              {t}
            </button>
          ))}
          <button onClick={onClose} style={{
            padding: '0 1rem', background: 'transparent', border: 'none',
            color: 'var(--text-dim)', cursor: 'pointer', fontSize: '1.25rem',
          }}>
            ×
          </button>
        </div>

        <div style={{ padding: '1rem', overflow: 'auto' }}>
          {tab === 'general' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-dim)', fontSize: '0.875rem' }}>Game Stats</h3>
                <div style={{ fontSize: '0.875rem', color: 'var(--text)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span>Total Big Crunches: {exportData.totalBigCrunches}</span>
                  <span>Total Play Time: {Math.floor(exportData.totalPlayTime / 60000)}min</span>
                  <span>Infinity Points: {exportData.infinityPoints}</span>
                </div>
              </div>
            </div>
          )}
          {tab === 'save' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button onClick={handleExport} style={{
                  padding: '0.5rem 1rem', background: 'var(--infinity)', border: 'none',
                  borderRadius: '6px', color: '#000', fontWeight: 600, cursor: 'pointer',
                }}>
                  Export Save
                </button>
                <button onClick={handleImport} style={{
                  padding: '0.5rem 1rem', background: 'var(--border)', border: '1px solid var(--border)',
                  borderRadius: '6px', color: 'var(--text)', cursor: 'pointer',
                }}>
                  Import Save
                </button>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                Export saves your progress as a base64 string. Import loads it back.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}