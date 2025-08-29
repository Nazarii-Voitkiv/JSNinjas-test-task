import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import SuperheroForm from '../components/heroes/SuperheroForm'

describe('SuperheroForm', () => {
  it('adds and removes superpower tag and submits', async () => {
    const onSubmit = vi.fn()
    render(<SuperheroForm onSubmit={onSubmit} />)

    fireEvent.change(screen.getByLabelText('Nickname'), { target: { value: 'Batman' } })
    fireEvent.change(screen.getByLabelText('Real Name'), { target: { value: 'Bruce Wayne' } })
    fireEvent.change(screen.getByLabelText('Origin Description'), { target: { value: 'Rich vigilante with gadgets' } })

    const input = screen.getByPlaceholderText('Add superpower')
    fireEvent.change(input, { target: { value: 'Stealth' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(screen.getByText('Stealth')).toBeInTheDocument()

    fireEvent.click(screen.getByText('×'))
    expect(screen.queryByText('Stealth')).not.toBeInTheDocument()

    // Re-add one tag to satisfy validation
    fireEvent.change(input, { target: { value: 'Martial Arts' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    fireEvent.click(screen.getByText('Save'))
    // On validation pass, RHF will call our onSubmit
    await new Promise((r) => setTimeout(r, 0))
    // wait for RHF async handlers
    expect(onSubmit).toHaveBeenCalled()
  })
})
