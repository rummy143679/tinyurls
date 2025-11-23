'use client'

import { useEffect, useState } from 'react'
import LinkForm from '@/app/components/LinkForm'
import LinksTable from '@/app/components/LinksTable'
import LoadingSpinner from '@/app/components/LoadingSpinner'

export default function DashboardPage() {
  const [links, setLinks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('')

  const fetchLinks = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/links')
      if (!res.ok) throw new Error('Failed to fetch links')
      const data = await res.json()
      setLinks(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLinks()
  }, [])

  const handleAdd = (newLink) => {
    setLinks((prev) => [newLink, ...prev])
  }

  const handleDelete = (code) => {
    setLinks((prev) => prev.filter((link) => link.code !== code))
  }

  const filteredLinks = links.filter(
    (link) =>
      link.code.toLowerCase().includes(filter.toLowerCase()) ||
      link.target.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-8">
        Dashboard
      </h1>

      <section className="mb-8">
        <LinkForm onAdd={handleAdd} />
      </section>

      <section className="mb-6">
        <input
          type="text"
          placeholder="Search by code or URL"
          aria-label="Search links by code or URL"
          className="w-full max-w-md border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </section>

      {loading && (
        <div className="flex justify-center py-10">
          <LoadingSpinner />
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="text-red-600 text-center mb-6 font-medium"
        >
          {error}
        </div>
      )}

      {!loading && !error && (
        <LinksTable
          links={filteredLinks}
          onDelete={handleDelete}
          fetchLinks={fetchLinks}
        />
      )}
    </div>
  )
}

