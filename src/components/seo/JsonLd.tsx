import { useEffect } from 'react'

export function JsonLd({ json }: { json: string }) {
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = json
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [json])

  return null
}
