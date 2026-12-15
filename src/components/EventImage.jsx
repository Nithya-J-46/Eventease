const FALLBACK_IMAGE = `${import.meta.env.BASE_URL}images/event-image-fallback.svg`

export default function EventImage({
  src,
  alt,
  position = 'center',
  loading = 'lazy',
  fetchPriority,
  className,
}) {
  function handleError(event) {
    const image = event.currentTarget
    if (image.dataset.fallbackApplied) return
    image.dataset.fallbackApplied = 'true'
    image.src = FALLBACK_IMAGE
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      style={{ objectPosition: position }}
      onError={handleError}
    />
  )
}
