import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'

// The notes load only when someone opens them, so the home page ships less.
const page = (load) => () => load().then((m) => ({ Component: m.default }))

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'blogs', lazy: page(() => import('../Blogs/Blogs')) },
      {
        path: 'blogs',
        lazy: page(() => import('../Blogs/PostLayout')),
        children: [
          { path: 'blog-1', lazy: page(() => import('../Blogs/Blogsch/B1')) },
          { path: 'blog-2', lazy: page(() => import('../Blogs/Blogsch/B2')) },
          { path: 'blog-3', lazy: page(() => import('../Blogs/Blogsch/B3')) },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
