import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import HomePage from '../pages/HomePage'
import * as api from '../api/superheroes'
import { withProviders } from '../test/utils'

describe('HomePage', () => {
  it('renders list and paginates', async () => {
    const fetchSpy = vi.spyOn(api, 'fetchSuperheroes')
    fetchSpy.mockResolvedValueOnce({
      items: Array.from({ length: 5 }).map((_, i) => ({ id: `${i + 1}`, nickname: `H${i + 1}`, previewImageUrl: null })),
      page: 1,
      limit: 5,
      total: 10,
      totalPages: 2,
    } as any)

    fetchSpy.mockResolvedValueOnce({
      items: Array.from({ length: 5 }).map((_, i) => ({ id: `${i + 6}`, nickname: `H${i + 6}`, previewImageUrl: null })),
      page: 2,
      limit: 5,
      total: 10,
      totalPages: 2,
    } as any)

    render(withProviders(<HomePage />))

    expect(await screen.findByText('H1')).toBeInTheDocument()
    const next = screen.getByText('Next')
    fireEvent.click(next)

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith(2, 5)
    })
  })
})

