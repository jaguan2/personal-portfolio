import { useState } from 'react'
import './ProjectImage.css'

// A keyed image resets its loading state whenever a gallery changes slides.
function ImagePreview({ src, alt, retry, ...imageProps }) {
  const [status, setStatus] = useState(src ? 'loading' : 'error')
  const [attempt, setAttempt] = useState(0)
  return (
    <span className={`project-image is-${status}`}>
      {src && <img
        {...imageProps}
        key={attempt}
        src={src}
        alt={alt}
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
      />}
      {status === 'loading' && <span className="project-image-loading" role="status">Loading preview…</span>}
      {status === 'error' && <span className="project-image-error" role="status">
        <strong>Preview unavailable</strong>
        <span>{alt}</span>
        {retry && src && <button type="button" onClick={() => {
          setStatus('loading')
          setAttempt(value => value + 1)
        }}>Retry image</button>}
      </span>}
    </span>
  )
}

function ProjectImage(props) {
  return <ImagePreview key={props.src} {...props} />
}

export default ProjectImage
