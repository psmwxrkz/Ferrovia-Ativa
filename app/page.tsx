import { TrainFront, Truck } from "lucide-react"
import { railwayCameras, highwayCameras } from "@/lib/cameras"
import { CameraSection } from "@/components/camera-section"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Page() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <img src="/teg-logo.png" alt="Logo TEG" className="h-10 w-auto object-contain md:h-12" />
          <div className="text-center">
            <h1 className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground md:text-base">
              Câmeras OCR
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <img src="/teag-logo.png" alt="Logo TEAG" className="h-10 w-auto object-contain md:h-12" />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="flex flex-col gap-10">
          <CameraSection title="Câmeras Ferroviárias" icon={TrainFront} cameras={railwayCameras} />
          <CameraSection title="Câmeras Rodoviárias" icon={Truck} cameras={highwayCameras} />
        </div>
      </main>
    </div>
  )
}
