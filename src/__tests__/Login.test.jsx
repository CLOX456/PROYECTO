import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Login from '../components/Login'

test('renders login form and validates inputs', async () => {
  render(
    <BrowserRouter>
      <Login />
    </BrowserRouter>
  )

  const email = screen.getByLabelText(/email/i)
  const password = screen.getByLabelText(/password/i)
  const button = screen.getByRole('button', { name: /entrar/i })

  // initially empty
  expect(email.value).toBe('')
  expect(password.value).toBe('')

  // invalid email
  fireEvent.change(email, { target: { value: 'invalid' } })
  fireEvent.change(password, { target: { value: '123' } })
  fireEvent.click(button)

  expect(await screen.findByText(/introduce un email válido/i)).toBeInTheDocument()
  expect(await screen.findByText(/la contraseña debe tener al menos 6 caracteres/i)).toBeInTheDocument()
})
