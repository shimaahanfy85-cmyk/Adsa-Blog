
import { createBrowserRouter,RouterProvider} from 'react-router-dom'
import Notfound from './Pages/Notfound/Notfound'
import Home from './Pages/Home/Home'
import Blog from './Pages/Blog/Blog'
import Mainlayout from './Layouts/Mainlayout/Mainlayout'
import Blogdetails from './Pages/Blogdetails/Blogdetails'
import About from './Pages/About/About'

function App() {

  const router= createBrowserRouter([
    {path:"/", element:<Mainlayout/>,children:[
      {path:"/", element:<Home/>},
      {path:"about", element:<About/>},
      {path:"blog/category/:category", element:<Blog/>},
      {path:"blog/:slug", element:<Blogdetails/>},
    {path:"blog", element:<Blog/>}
    
    ]},
    {path:"*", element:<Notfound/>},
   
  ], {
  basename: "/Adsa-Blog"
})
  
  

  return (
    <>
    <RouterProvider router={router}/>
      
    </>
  )
}


export default App
