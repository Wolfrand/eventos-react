import './App.css'
import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react';

function App() {
  const handleclick = () => {
    alert('Você clicou no botão')
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLInputElement>) => {
    alert(`A tecla pressionada foi: ${event.key}`)
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    alert(`O formulário foi enviado`)
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);
  };

  return (
    <>
      <div>
        <p>Evento com onClick</p>

        <button onClick={handleclick}>Clique aqui</button>
      </div>

      <div>
        <p>Evento com onKeyDown</p>

        <input type='text' placeholder='Digite aqui' onKeyDown={handleKeyPress} />
      </div>

      <div>
        <p>Evento com onSubmit</p>

        <form action='' onSubmit={handleSubmit}>
          <input type='text' placeholder='Digite aqui' />

          <button type="submit">Enviar</button>
        </form>
      </div>

      <div>
        <p>Evento com onChange visto no console</p>

        <input type='text' placeholder='Digite aqui' onChange={handleChange} />
      </div>
    </>
  )
}

export default App