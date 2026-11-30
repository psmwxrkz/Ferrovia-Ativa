import type { LucideIcon } from "lucide-react"
import type { Camera } from "@/lib/cameras"
import { CameraCard } from "@/components/camera-card"

export function CameraSection({
  title,
  icon: Icon,
  cameras,
}: {
  title: string
  icon: LucideIcon
  cameras: Camera[]
}) {
  return (
    <section>
      <div className="mb-4 flex items-center gap-2.5 border-b border-border pb-3">
        <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">{title}</h2>
        <span className="ml-auto text-xs font-medium text-muted-foreground">{cameras.length} câmeras</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {cameras.map((camera) => (
          <CameraCard key={camera.name} camera={camera} />
        ))}
      </div>
    </section>
  )
}
