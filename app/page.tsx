import { Hero } from "@/components/hero"
import { ProblemCategories } from "@/components/problem-categories"
import { Statistics } from "@/components/statistics"
import { CallToAction } from "@/components/call-to-action"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ProblemCategories />
      <Statistics />
      <CallToAction />
    </main>
  )
}
