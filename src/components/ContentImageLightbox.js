import React, { useEffect, useRef, useState } from 'react'

export function ContentImageLightbox({ id, html }) {
  const contentRef = useRef(null)
  const dialogRef = useRef(null)
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    const content = contentRef.current
    if (!content) return undefined

    const images = content.querySelectorAll('img')
    const openImage = (image) => {
      const largestSource = image.srcset
        ?.split(',')
        .map((candidate) => candidate.trim().split(/\s+/))
        .filter((candidate) => candidate.length > 1)
        .sort((a, b) => parseInt(a[1], 10) - parseInt(b[1], 10))
        .pop()?.[0]

      setActiveImage({
        src: largestSource || image.currentSrc || image.src,
        alt: image.alt || 'Expanded image',
      })
    }

    images.forEach((image) => {
      image.tabIndex = 0
      image.setAttribute('role', 'button')
      image.setAttribute('aria-label', `Open image: ${image.alt || 'photo'}`)
    })

    const getImageTarget = (target) =>
      target instanceof Element ? target.closest('img') : null

    const handleClick = (event) => {
      const image = getImageTarget(event.target)
      if (!image || !content.contains(image)) return
      event.preventDefault()
      openImage(image)
    }

    const handleKeyDown = (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      const image = getImageTarget(event.target)
      if (!image || !content.contains(image)) return
      event.preventDefault()
      openImage(image)
    }

    content.addEventListener('click', handleClick)
    content.addEventListener('keydown', handleKeyDown)

    return () => {
      content.removeEventListener('click', handleClick)
      content.removeEventListener('keydown', handleKeyDown)
      images.forEach((image) => {
        image.removeAttribute('tabindex')
        image.removeAttribute('role')
        image.removeAttribute('aria-label')
      })
    }
  }, [html])

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && activeImage && !dialog.open) dialog.showModal()
  }, [activeImage])

  return (
    <>
      <div
        id={id}
        className="post-content"
        ref={contentRef}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <dialog
        ref={dialogRef}
        className="image-lightbox"
        aria-label="Expanded image viewer"
        onClose={() => setActiveImage(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close()
        }}
      >
        {activeImage && (
          <div className="image-lightbox-content">
            <button
              className="image-lightbox-close"
              type="button"
              aria-label="Close image viewer"
              onClick={() => dialogRef.current?.close()}
            >
              ×
            </button>
            <img src={activeImage.src} alt={activeImage.alt} />
            {activeImage.alt && <p>{activeImage.alt}</p>}
          </div>
        )}
      </dialog>
    </>
  )
}
