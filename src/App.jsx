import { useState } from 'react'
import './App.css'
import Conversor from './conversor'

function App() {
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
const [logueado, setLogueado] = useState(false)


//-------------------------------------------------------------FUNCIONES----------------------------


  function cambiarUsuario(e){
    setUsuario(e.target.value)
  }
  function cambiarClave(e){
    setClave(e.target.value)
  }

  function ingresar(){
  if(usuario === 'admin' && clave === '1234'){
    alert('Bienvenido admin')
    setLogueado(true)
  }
  else{
    alert('Usuario o clave incorrectos')
  }
  }



//-------------------------------------------------------------FUNCIONES----------------------------
  
if(logueado) {
 return <Conversor />
}
  return (
        <>
        <h1>Login</h1>
          <input type="text" placeholder="Enter your username" name='usuario' id='usuario' value={usuario} onChange={cambiarUsuario} />
          <input type="password" placeholder="Enter your password" id='clave' value={clave} onChange={cambiarClave} />
          <button onClick={ingresar}>Login</button>
        </>
    
  )
}

export default App
usuario