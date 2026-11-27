import { useCallback, useEffect, useRef, useState } from 'react'

type Success<T> = { status: 'success'; data: T; error: undefined }
type Failure = { status: 'error'; data: undefined; error: Error }
type Result<T> = Success<T> | Failure

interface Cache<T> {
  key: string
  attempt: number
  result: Result<T>
}

export type AsyncState<T> =
  | { status: 'idle'; data: undefined; error: undefined; reload: () => void }
  | { status: 'loading'; data: undefined; error: undefined; reload: () => void }
  | { status: 'success'; data: T; error: undefined; reload: () => void }
  | { status: 'error'; data: undefined; error: Error; reload: () => void }

export function useAsync<T>(key: string, factory: () => Promise<T>): AsyncState<T> {
  const factoryRef = useRef(factory)
  const [attempt, setAttempt] = useState(0)
  const [cache, setCache] = useState<Cache<T> | null>(null)

  useEffect(() => {
    factoryRef.current = factory
  })

  useEffect(() => {
    if (!key) return
    let active = true
    factoryRef.current()
      .then((data) => {
        if (!active) return
        setCache({ key, attempt, result: { status: 'success', data, error: undefined } })
      })
      .catch((error: unknown) => {
        if (!active) return
        setCache({
          key,
          attempt,
          result: {
            status: 'error',
            data: undefined,
            error: error instanceof Error ? error : new Error('Unknown error'),
          },
        })
      })

    return () => {
      active = false
    }
  }, [key, attempt])

  const reload = useCallback(() => setAttempt((value) => value + 1), [])

  if (!key) return { status: 'idle', data: undefined, error: undefined, reload }

  if (!cache || cache.key !== key || cache.attempt !== attempt) {
    return { status: 'loading', data: undefined, error: undefined, reload }
  }

  if (cache.result.status === 'success') {
    return { status: 'success', data: cache.result.data, error: undefined, reload }
  }

  return { status: 'error', data: undefined, error: cache.result.error, reload }
}
