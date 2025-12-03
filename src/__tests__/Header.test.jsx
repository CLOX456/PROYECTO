import React from 'react'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Header from '../components/Header'

test('renders header links', () => {
  render(
    <BrowserRouter>
      <Header />
    </BrowserRouter>
  )
  expect(screen.getByText(/MiApp/i)).toBeInTheDocument()
  expect(screen.getByText(/Inicio/i)).toBeInTheDocument()
  expect(screen.getByText(/Dashboard/i)).toBeInTheDocument()
})
