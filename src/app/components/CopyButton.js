'use client'
import { useState } from 'react'

export default function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      type="button"
      title="Copy URL"
      aria-label={copied ? 'Copied URL to clipboard' : 'Copy URL to clipboard'}
      className={`
        ml-2 px-3 py-1 rounded-md text-sm 
        ${copied ? 'bg-green-100 text-green-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}
        transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500
      `}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}
