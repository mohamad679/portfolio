import Hero from "@/components/sections/Hero"
import Stats from "@/components/sections/Stats"
import About from "@/components/sections/About"
import Skills from "@/components/sections/Skills"
import Projects from "@/components/sections/Projects"
import Blog from "@/components/sections/Blog"
import Contact from "@/components/sections/Contact"
import { getAllPosts } from "@/lib/mdx"

export default function Home() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-20">
      <Hero />
      <Stats />
      <About />
      <Skills />
      <Projects />
      <Blog posts={posts} />
      <Contact />
    </div>
  )
}
