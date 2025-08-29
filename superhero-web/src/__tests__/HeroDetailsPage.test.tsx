import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import HeroDetailsPage from '../pages/HeroDetailsPage'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import * as api from '../api/superheroes'
import { ToastProvider } from '../components/common/Toast'

describe('HeroDetailsPage', () => {
  it('renders images and deletes one', async () => {
    const qc = new QueryClient()
    const hero = {
      id: '1',
      nickname: 'Spidey',
      realName: 'Peter Parker',
      originDescription: 'Bitten by a spider',
      superpowers: ['Web'],
      images: [
        { id: 'img1', url: 'http://example.com/1.jpg', filename: '1.jpg' },
        { id: 'img2', url: 'http://example.com/2.jpg', filename: '2.jpg' },
      ],
    } as any
    vi.spyOn(api, 'fetchSuperhero').mockResolvedValue(hero)
    const delSpy = vi.spyOn(api, 'deleteImage').mockResolvedValue(true as any)

    render(
      <QueryClientProvider client={qc}>
        <ToastProvider>
          <MemoryRouter initialEntries={[`/hero/1`]}>
            <Routes>
              <Route path="/hero/:id" element={<HeroDetailsPage />} />
            </Routes>
          </MemoryRouter>
        </ToastProvider>
      </QueryClientProvider>,
    )

    expect(await screen.findByText('Spidey')).toBeInTheDocument()
    expect(screen.getByText('1.jpg')).toBeInTheDocument()

    fireEvent.click(screen.getAllByText('Delete')[0])
    fireEvent.click(await screen.findByText('Confirm'))

    await waitFor(() => expect(delSpy).toHaveBeenCalledWith('1', 'img1'))
  })
})

