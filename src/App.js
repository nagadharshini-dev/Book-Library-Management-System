import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { BookProvider } from './context/BookContext'
import NavigationBar from './components/Navbar'
import Home from './pages/Home'
import AddBook from './pages/AddBook'
import EditBook from './pages/EditBook'
import ViewBook from './pages/ViewBook'



function App(){
  return (
    <BookProvider>
      <Router>
        <NavigationBar />
        <div className="container mt-4">
          <Routes>
            <Route exact path="/" Component={Home}></Route>
            <Route path="/add" Component={AddBook}></Route>
            <Route path="/edit/:id" Component={EditBook}></Route>
            <Route path="/view/:id" Component={ViewBook}></Route>
          </Routes>

        </div>
      </Router>
    </BookProvider>
  )
}

export default App;
