import React, { useState, Suspense } from 'react'

const LazyHeavy = React.lazy(() => import('./Heavy'))

export function Light() {
  const [showBar, setShowBar] = useState<boolean>(false)

  const handleLoadBar = () => {
    setShowBar(true)
  }

  return (
    <div>
      <h1>Component Light</h1>
      <button onClick={handleLoadBar}>Load Heavy Component</button>
      {showBar && (
        <Suspense fallback={<div>Loading Heavy...</div>}>
          <LazyHeavy />
        </Suspense>
      )}
    </div>
  )
}
