"use client"

import { Camera as CameraIcon, ExternalLink } from "lucide-react"
import type { Camera } from "@/lib/cameras"

function normalize(url: string) {
  return url.startsWith("http") ? url : `http://${url}`
}

export function CameraCard({ camera }: { camera: Camera }) {
  const openMain = () => window.open(normalize(camera.url), "_blank")

  return (
    <div
      onClick={openMain}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          openMain()
        }
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50"
    >
      <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-neutral-800">
        <div className="flex flex-col items-center gap-2 text-neutral-400 transition-colors group-hover:text-primary">
          <CameraIcon className="h-7 w-7" aria-hidden="true" />
          <span className="text-xs font-medium">Visualizar</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <span className="min-w-0 flex-1 text-sm font-semibold leading-tight text-foreground text-balance">
          {camera.name}
        </span>

        {camera.altUrl && (
          <button
            type="button"
            title={`${camera.altName} — Abrir em nova aba`}
            onClick={(e) => {
              e.stopPropagation()
              window.open(normalize(camera.altUrl!), "_blank")
            }}
            className="inline-flex items-center justify-center gap-1 rounded-md bg-accent px-2.5 py-1.5 text-xs font-medium text-accent-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            {camera.altName}
          </button>
        )}
      </div>
    </div>
  )
}
