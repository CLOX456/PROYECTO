import axios from 'axios'

const TOKEN_KEY = 'app_token'

export function setToken(token){
  if(token){
    localStorage.setItem(TOKEN_KEY, token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
  } else {
    localStorage.removeItem(TOKEN_KEY)
    delete axios.defaults.headers.common['Authorization']
  }
}

export function getToken(){
  return localStorage.getItem(TOKEN_KEY)
}

export function isLogged(){
  return !!getToken()
}

// Initialize axios header if token present on load
const existing = getToken()
if(existing){
  axios.defaults.headers.common['Authorization'] = `Bearer ${existing}`
}

export default { setToken, getToken, isLogged }
