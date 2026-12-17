import StackStory from '../sections/StackStory'
import Work from '../sections/Work'
import About from '../sections/About'
import Experience from '../sections/Experience'
import Contact from '../sections/Contact'
import { usePageMeta } from '../lib/seo'

export default function Home() {
  usePageMeta({ path: '/' })
  return (
    <>
      <StackStory />
      <Work />
      <About />
      <Experience />
      <Contact />
    </>
  )
}
