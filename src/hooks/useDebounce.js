import { useEffect, useState } from 'react'

/**
 * Custom hook that debounces a value by a specified delay.
 * Useful for optimizing search inputs to prevent excessive re-renders.
 *
 * @param {any} value - The value to debounce
 * @param {number} delay - The debounce delay in milliseconds (default: 300ms)
 * @returns {any} The debounced value
 */
export default function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])

  return debouncedValue
}
