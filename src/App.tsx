
import './App.css'
import TodoCard from './components/TodoCard/TodoCard'
import Badge from './components/TopBar/Badge'


function App() {
  
  return (
    <>
      <section className="center">
        <Badge/>
        <TodoCard/>
      </section>
    </>
  )
}

export default App
