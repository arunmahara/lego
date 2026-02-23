import { useState, useEffect, useRef } from 'react'
import { useStore } from '../../store/useStore'
import {
  saveProject,
  listProjects,
  deleteProject,
  loadProject,
  serializeProject,
  deserializeProject,
  exportProjectFile,
} from '../../utils/storage'
import type { SavedProject } from '../../types'
import './SaveLoadDialog.css'

interface SaveLoadDialogProps {
  open: boolean
  onClose: () => void
}

export function SaveLoadDialog({ open, onClose }: SaveLoadDialogProps) {
  const [projects, setProjects] = useState<SavedProject[]>([])
  const [projectName, setProjectName] = useState('')
  const bricks = useStore((s) => s.bricks)
  const loadBricks = useStore((s) => s.loadBricks)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      listProjects().then(setProjects).catch(() => {})
    }
  }, [open])

  if (!open) return null

  const handleSave = async () => {
    if (!projectName.trim()) return
    const project: SavedProject = {
      name: projectName.trim(),
      thumbnail: '',
      timestamp: Date.now(),
      bricks,
      cameraPosition: [25, 19, 25],
      cameraTarget: [16, 0, 16],
    }
    await saveProject(project)
    setProjects(await listProjects())
    setProjectName('')
  }

  const handleLoad = async (name: string) => {
    const project = await loadProject(name)
    if (project) {
      loadBricks(project.bricks)
      onClose()
    }
  }

  const handleDelete = async (name: string) => {
    await deleteProject(name)
    setProjects(await listProjects())
  }

  const handleExport = () => {
    const json = serializeProject(
      projectName || 'untitled',
      bricks,
      [25, 19, 25],
      [16, 0, 16]
    )
    exportProjectFile(json, `${projectName || 'untitled'}.lego.json`)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const project = deserializeProject(reader.result as string)
        loadBricks(project.bricks)
        onClose()
      } catch {
        // invalid file
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog-card" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Save / Load</h2>
          <button className="dialog-close" onClick={onClose}>×</button>
        </div>

        <div className="dialog-section">
          <div className="save-row">
            <input
              type="text"
              className="save-input"
              placeholder="Project name..."
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
            <button className="dialog-btn primary" onClick={handleSave}>Save</button>
          </div>
        </div>

        <div className="dialog-section">
          <h3>Saved Projects</h3>
          {projects.length === 0 ? (
            <p className="empty-text">No saved projects yet.</p>
          ) : (
            <div className="project-list">
              {projects.map((p) => (
                <div key={p.name} className="project-item">
                  <div className="project-info">
                    <span className="project-name">{p.name}</span>
                    <span className="project-meta">
                      {p.bricks.length} bricks · {new Date(p.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="project-actions">
                    <button className="dialog-btn" onClick={() => handleLoad(p.name)}>Load</button>
                    <button className="dialog-btn danger" onClick={() => handleDelete(p.name)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dialog-section">
          <h3>Import / Export</h3>
          <div className="import-export-row">
            <button className="dialog-btn" onClick={handleExport}>Export .lego.json</button>
            <button className="dialog-btn" onClick={() => fileInputRef.current?.click()}>
              Import File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.lego.json"
              style={{ display: 'none' }}
              onChange={handleImport}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
