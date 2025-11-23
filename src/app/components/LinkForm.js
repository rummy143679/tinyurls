'use client'
import { useState } from 'react'

export default function LinkForm({ onAdd }) {
  const [target, setTarget] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)

  const validateUrl = (url) => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!validateUrl(target)) {
      setError('Please enter a valid URL.')
      return
    }
    if (code && !/^[A-Za-z0-9]{6,8}$/.test(code)) {
      setError('Code must be 6-8 alphanumeric characters.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target, code: code || undefined }),
      })

      if (res.status === 409) {
        setError('Code already exists, please choose another.')
      } else if (!res.ok) {
        setError('Failed to create link.')
      } else {
        const data = await res.json()
        setSuccess('Link created successfully!')
        setTarget('')
        setCode('')
        onAdd(data)
      }
    } catch {
      setError('Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto"
      noValidate
      aria-live="polite"
    >
      <div className="mb-5">
        <label htmlFor="target" className="block text-sm font-semibold mb-1 text-gray-700">
          Long URL <span className="text-red-500">*</span>
        </label>
        <input
          id="target"
          type="url"
          placeholder="https://example.com"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-4 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          required
          disabled={loading}
          aria-invalid={error?.toLowerCase().includes('url') ? 'true' : 'false'}
        />
      </div>

      <div className="mb-5">
        <label htmlFor="code" className="block text-sm font-semibold mb-1 text-gray-700">
          Custom Code <span className="text-gray-500">(optional, 6-8 alphanumeric chars)</span>
        </label>
        <input
          id="code"
          type="text"
          placeholder="docs123"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-4 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          disabled={loading}
          maxLength={8}
          minLength={6}
          aria-invalid={error?.toLowerCase().includes('code') ? 'true' : 'false'}
        />
      </div>

      {error && (
        <p className="text-red-600 mb-4 font-medium" role="alert" aria-live="assertive">
          {error}
        </p>
      )}
      {success && (
        <p className="text-green-600 mb-4 font-medium" role="status" aria-live="polite">
          {success}
        </p>
      )}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white rounded-md py-3 font-semibold hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition"
        disabled={loading}
      >
        {loading ? 'Creating...' : 'Create Link'}
      </button>
    </form>
  )
}
