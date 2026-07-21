export default function SceneNavBar({ scenes, activeId, onSelect }) {
  if (!scenes?.length) return null

  return (
    <nav
      className="absolute inset-x-0 bottom-0 z-20 bg-black/70 backdrop-blur-md"
      aria-label="Navegación entre espacios"
    >
      <ul className="flex gap-3 overflow-x-auto px-4 py-3 md:justify-center md:px-6">
        {scenes.map((scene) => {
          const isActive = scene.id === activeId
          return (
            <li key={scene.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelect(scene.id)}
                className={`group flex w-[88px] flex-col items-center gap-1 rounded-md p-1 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive ? 'ring-2 ring-accent' : 'opacity-80 hover:opacity-100'
                }`}
                aria-label={`Ir a ${scene.name}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <img
                  src={scene.thumbnail_url || scene.image_url}
                  alt={`Miniatura de ${scene.name}`}
                  width={80}
                  height={60}
                  className="h-[60px] w-[80px] rounded object-cover"
                />
                <span className="w-full truncate text-center text-[11px] text-text">
                  {scene.name}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
