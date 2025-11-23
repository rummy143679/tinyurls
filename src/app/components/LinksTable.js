'use client'

import { useState } from 'react'
import CopyButton from './CopyButton'
import ViewStatsButton from './ViewStatsButton'

export default function LinksTable({ links, onDelete, fetchLinks }) {
  const [sortKey, setSortKey] = useState('code')
  const [sortAsc, setSortAsc] = useState(true)
  const [localLinks, setLocalLinks] = useState(links)

  const sortLinks = (items) => {
    return [...items].sort((a, b) => {
      let valA = a[sortKey]
      let valB = b[sortKey]
      if (valA === null) return 1
      if (valB === null) return -1
      if (sortKey === 'last_clicked') {
        valA = valA ? new Date(valA) : 0
        valB = valB ? new Date(valB) : 0
      } else if (sortKey === 'total_clicks') {
        valA = +valA
        valB = +valB
      } else {
        valA = valA.toString().toLowerCase()
        valB = valB.toString().toLowerCase()
      }
      if (valA < valB) return sortAsc ? -1 : 1
      if (valA > valB) return sortAsc ? 1 : -1
      return 0
    })
  }

  const handleSort = (key) => {
    if (key === sortKey) setSortAsc(!sortAsc)
    else {
      setSortKey(key)
      setSortAsc(true)
    }
  }

  const linksSorted = sortLinks(links)

  async function handleDeleteLink(code, onDelete, setLocalLinks) {
    if (confirm(`Delete link with code "${code}"? This cannot be undone.`)) {
      try {
        const res = await fetch(`/api/links/${code}`, { method: 'DELETE' })
        console.log(res)
        const data = await res.json()
        if (res.ok) {
          onDelete(code)
          setLocalLinks((prev) => prev.filter((link) => link.code !== code))
          alert('Link deleted successfully.')
        } else {
          alert(`Failed to delete link: ${data.error || data.message || 'Unknown error'}`)
        }
      } catch (error) {
        alert('An error occurred while deleting the link.')
        console.error(error)
      }
    }
  }

  const getSortIndicator = (key) => {
    if (key !== sortKey) return null
    return sortAsc ? '▲' : '▼'
  }

  return (
    <div className="overflow-x-auto rounded shadow-md">
      <table className="min-w-full bg-white border border-gray-200">
        <thead className="bg-gray-100 text-gray-600 uppercase text-sm font-semibold select-none">
          <tr>
            <th
              onClick={() => handleSort('code')}
              className="cursor-pointer px-4 py-3 text-left border-b border-gray-200"
              scope="col"
              aria-sort={sortKey === 'code' ? (sortAsc ? 'ascending' : 'descending') : 'none'}
            >
              Code {getSortIndicator('code')}
            </th>
            <th
              onClick={() => handleSort('target')}
              className="cursor-pointer px-4 py-3 text-left border-b border-gray-200"
              scope="col"
              aria-sort={sortKey === 'target' ? (sortAsc ? 'ascending' : 'descending') : 'none'}
            >
              Target URL {getSortIndicator('target')}
            </th>
            <th
              onClick={() => handleSort('total_clicks')}
              className="cursor-pointer px-4 py-3 text-center border-b border-gray-200"
              scope="col"
              aria-sort={sortKey === 'total_clicks' ? (sortAsc ? 'ascending' : 'descending') : 'none'}
            >
              Total Clicks {getSortIndicator('total_clicks')}
            </th>
            <th
              onClick={() => handleSort('last_clicked')}
              className="cursor-pointer px-4 py-3 text-center border-b border-gray-200"
              scope="col"
              aria-sort={sortKey === 'last_clicked' ? (sortAsc ? 'ascending' : 'descending') : 'none'}
            >
              Last Clicked {getSortIndicator('last_clicked')}
            </th>
            <th className="px-4 py-3 border-b border-gray-200 text-center" scope="col">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {linksSorted.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center py-6 text-gray-500">
                No links found.
              </td>
            </tr>
          ) : (
            linksSorted.map(({ code, target, total_clicks, last_clicked }) => (
              <tr
                key={code}
                className="hover:bg-gray-50 border-b border-gray-200 transition-colors duration-150"
              >
                <td className="px-4 py-2 font-mono text-indigo-700 whitespace-nowrap">
                  <a
                    href={`/${code}`}
                    className="text-indigo-600 underline hover:text-indigo-800"
                    rel="noopener noreferrer"
                  >
                    {code}
                  </a>
                </td>
                <td
                  className="px-4 py-2 truncate max-w-xs hover:whitespace-normal hover:overflow-visible"
                  title={target}
                >
                  {target}
                </td>
                <td className="px-4 py-2 text-center">{total_clicks}</td>
                <td className="px-4 py-2 text-center">
                  {last_clicked ? new Date(last_clicked).toLocaleString() : '-'}
                </td>
                <td className="px-4 py-2 text-center flex justify-center space-x-3">
                  <CopyButton text={target} />
                  <button
                    onClick={() => handleDeleteLink(code, onDelete, setLocalLinks)}
                    className="text-red-600 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
                    title={`Delete link ${code}`}
                    aria-label={`Delete link ${code}`}
                    type="button"
                  >
                    Delete
                  </button>
                  <ViewStatsButton code={code} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}