import React from 'react'
import Threads from './Pages/Threads';
import Todolist from './Pages/Todolist'

const App = () => {
  return (
    // <div style={{ width: '100%', height: '600px', position: 'relative' }}>
    //   <Threads
    //     amplitude={1}
    //     distance={0}
    //     enableMouseInteraction={true}
    //   />
    // </div>
    <div>
      <Todolist></Todolist>
    </div>
  )
}

export default App