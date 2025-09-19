import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Briefcase, GraduationCap, Leaf, Accessibility, Users, Brain, Shield, Heart } from "lucide-react"
import Link from "next/link"

const problems = [
  {
    id: "unemployment",
    title: "Ishsizlik",
    description: "Yoshlar va ayollar o'rtasida ishsizlik muammosi",
    icon: Briefcase,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    id: "education",
    title: "Ta'lim Imkoniyatlari",
    description: "Qishloq va shahar o'rtasida ta'lim tafovuti",
    icon: GraduationCap,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-900/20",
  },
  {
    id: "environment",
    title: "Atrof-muhit",
    description: "Ifloslanish va chiqindilar muammosi",
    icon: Leaf,
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
  },
  {
    id: "disability",
    title: "Nogironlar Integratsiyasi",
    description: "Jamiyatga moslashish va imkoniyatlar",
    icon: Accessibility,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
  },
  {
    id: "gender",
    title: "Gender Tengligi",
    description: "Ayollar huquqlari va imkoniyatlari",
    icon: Users,
    color: "text-pink-600 dark:text-pink-400",
    bgColor: "bg-pink-50 dark:bg-pink-900/20",
  },
  {
    id: "mental-health",
    title: "Ruhiy Salomatlik",
    description: "Yoshlar orasida ruhiy salomatlik muammolari",
    icon: Brain,
    color: "text-indigo-600 dark:text-indigo-400",
    bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
  },
  {
    id: "corruption",
    title: "Korrupsiya",
    description: "Shaffoflik va adolat masalalari",
    icon: Shield,
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-900/20",
  },
  {
    id: "healthcare",
    title: "Sog'liqni Saqlash",
    description: "Tibbiy xizmatlar va sifat muammolari",
    icon: Heart,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
  },
]

export function ProblemCategories() {
  return (
    <section className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Asosiy Ijtimoiy Muammolar
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Jamiyatimizning eng dolzarb muammolarini ko'rib chiqing va yechim topishda ishtirok eting
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem) => {
            const Icon = problem.icon
            return (
              <Card key={problem.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div
                    className={`w-16 h-16 rounded-full ${problem.bgColor} flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className={`h-8 w-8 ${problem.color}`} />
                  </div>
                  <CardTitle className="text-lg">{problem.title}</CardTitle>
                  <CardDescription className="text-sm">{problem.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href={`/problems/${problem.id}`}>Batafsil</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
