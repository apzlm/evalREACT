import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import ItemList from './Components/ItemList/ItemList'
import HomeComponent from './Components/HomeComponent/HomeComponent'
import ItemDetails from './Components/ItemDetails/ItemDetails'
import Layout from './Components/Layout/Layout'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />} >
            <Route index element={<HomeComponent />} />
            <Route path='items' >
              <Route index element={<ItemList />} />
              <Route path=':id' element={<ItemDetails />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
