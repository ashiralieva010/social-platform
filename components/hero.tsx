import { Button } from "@/components/ui/button"
import { ArrowRight, Users, Heart, Globe } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 text-balance">
            Ijtimoiy Muammolarni <span className="text-blue-600">Birgalikda</span> Hal Qilaylik
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto text-pretty">
            Jamiyatimizning eng dolzarb muammolarini aniqlash, muhokama qilish va yechim topish uchun birlashgan
            platforma
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/problems">
                Muammolarni Ko'rish <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              <Link href="/help">Yordam So'rash</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="bg-blue-100 dark:bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Jamoa Kuchi</h3>
            <p className="text-gray-600 dark:text-gray-300">Birgalikda ishlash orqali katta o'zgarishlar yaratamiz</p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">G'amxo'rlik</h3>
            <p className="text-gray-600 dark:text-gray-300">Har bir inson va muammo bizga muhim</p>
          </div>

          <div className="text-center">
            <div className="bg-purple-100 dark:bg-purple-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Keng Qamrov</h3>
            <p className="text-gray-600 dark:text-gray-300">Barcha ijtimoiy qatlamlarni qamrab olamiz</p>
          </div>
        </div>
      </div>
    </section>
  )
}
