import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import HeroCreatePage from '../pages/HeroCreatePage'
import * as heroApi from '../api/superheroes'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ToastProvider } from '../components/common/Toast'

// Mock navigate to assert redirect
vi.mock('react-router-dom', async (orig) => {
  const mod: any = await orig()
  return {
    ...mod,
    useNavigate: () => vi.fn(),
  }
})

describe('HeroCreatePage', () => {
  it('shows errors and posts on valid submit', async () => {
    const qc = new QueryClient()
    const createSpy = vi.spyOn(heroApi, 'createSuperhero')
    createSpy.mockResolvedValue({ id: '1', nickname: 'A', realName: 'B', originDescription: 'C'.repeat(10), superpowers: ['X'], images: [] } as any)

    render(
      <QueryClientProvider client={qc}>
        <ToastProvider>
          <HeroCreatePage />
        </ToastProvider>
      </QueryClientProvider>,
    )

    // Try submit empty
    fireEvent.click(screen.getByText('Save'))
    expect(await screen.findAllByText(/Min|Add at least/i)).toBeTruthy()

    // Fill and submit
    fireEvent.change(screen.getByLabelText('Nickname'), { target: { value: 'Thor' } })
    fireEvent.change(screen.getByLabelText('Real Name'), { target: { value: 'Odinson' } })
    fireEvent.change(screen.getByLabelText('Origin Description'), { target: { value: 'God of thunder'.repeat(10) } })

    const tagInput = screen.getByPlaceholderText('Add superpower')
    fireEvent.change(tagInput, { target: { value: 'Lightning' } })
    fireEvent.keyDown(tagInput, { key: 'Enter' })

    fireEvent.click(screen.getByText('Save'))

    await waitFor(() => expect(createSpy).toHaveBeenCalled())
  })
})

