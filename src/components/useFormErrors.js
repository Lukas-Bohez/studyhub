import { useEffect, useRef, useState } from 'react'

// Foutmeldingen van een formulier. Na een mislukte verzending krijgt het eerste veld met een fout de focus,
// zodat een toetsenbord- of schermlezergebruiker meteen op de juiste plek staat.
export function useFormErrors() {
  const [errors, setErrors] = useState({})
  const formRef = useRef(null)
  const attempt = useRef(0)
  const [tick, setTick] = useState(0)

  const fail = (next) => {
    setErrors(next)
    attempt.current += 1
    setTick(attempt.current)
  }

  useEffect(() => {
    if (!tick) return
    formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
  }, [tick])

  return { errors, fail, clear: () => setErrors({}), formRef }
}
