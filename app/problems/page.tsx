import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Briefcase,
  GraduationCap,
  Leaf,
  Accessibility,
  Brain,
  Heart,
  TrendingUp,
  MessageSquare,
  Eye,
} from "lucide-react"
import Link from "next/link"

const problems = [
  {
    id: "unemployment",
    title: "Ishsizlik Muammosi",
    description: "Yoshlar va ayollar o'rtasida ishsizlik darajasining yuqori bo'lishi",
    icon: Briefcase,
    severity: "Yuqori",
    discussions: 156,
    views: 2340,
    trending: true,
    tags: ["Yoshlar", "Ayollar", "Ish", "Iqtisod"],
  },
  {
    id: "education",
    title: "Ta'lim Tafovuti",
    description: "Qishloq va shahar o'rtasida ta'lim sifatida katta farq",
    icon: GraduationCap,
    severity: "Yuqori",
    discussions: 89,
    views: 1890,
    trending: false,
    tags: ["Ta'lim", "Qishloq", "Shahar", "Tafovut"],
  },
  {
    id: "environment",
    title: "Ekologik Muammolar",
    description: "Havo va suv ifloslanishi, chiqindilar muammosi",
    icon: Leaf,
    severity: "O'rta",
    discussions: 234,
    views: 3120,
    trending: true,
    tags: ["Ekologiya", "Ifloslanish", "Chiqindilar"],
  },
  {
    id: "disability",
    title: "Nogironlar Integratsiyasi",
    description: "Nogironligi bo'lgan shaxslarning jamiyatga moslashish muammolari",
    icon: Accessibility,
    severity: "Yuqori",
    discussions: 67,
    views: 1456,
    trending: false,
    tags: ["Nogironlar", "Integratsiya", "Huquqlar"],
  },
  {
    id: "mental-health",
    title: "Ruhiy Salomatlik",
    description: "Yoshlar orasida ruhiy salomatlik muammolarining ko'payishi",
    icon: Brain,
    severity: "Yuqori",
    discussions: 198,
    views: 2890,
    trending: true,
    tags: ["Ruhiy Salomatlik", "Yoshlar", "Stress"],
  },
  {
    id: "healthcare",
    title: "Tibbiy Xizmatlar",
    description: "Sog'liqni saqlash tizimidagi muammolar va sifat masalalari",
    icon: Heart,
    severity: "O'rta",
    discussions: 145,
    views: 2100,
    trending: false,
    tags: ["Tibbiyot", "Sifat", "Xizmat"],
  },
]

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "Yuqori":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
    case "O'rta":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
    default:
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
  }
}

export default function ProblemsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Ijtimoiy Muammolar</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Jamiyatimizning eng dolzarb muammolarini ko'rib chiqing va yechim topishda ishtirok eting
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {problems.map((problem) => {
            const Icon = problem.icon
            return (
              <Card key={problem.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{problem.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getSeverityColor(problem.severity)}>{problem.severity}</Badge>
                          {problem.trending && (
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <TrendingUp className="h-3 w-3" />
                              Trend
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-base mt-3">{problem.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      {problem.discussions} muhokama
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {problem.views} ko'rishlar
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {problem.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button asChild className="w-full">
                    <Link href={`/problems/${problem.id}`}>Batafsil Ko'rish</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
