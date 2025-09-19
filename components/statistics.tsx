import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, MessageSquare, CheckCircle } from "lucide-react"

const stats = [
  {
    title: "Faol Foydalanuvchilar",
    value: "12,500+",
    icon: Users,
    description: "Har oy platformada faol ishtirok etuvchilar",
  },
  {
    title: "Muhokama Qilingan Muammolar",
    value: "850+",
    description: "Turli ijtimoiy muammolar bo'yicha muhokamalar",
    icon: MessageSquare,
  },
  {
    title: "Hal Qilingan Masalalar",
    value: "320+",
    description: "Muvaffaqiyatli yechim topilgan muammolar",
    icon: CheckCircle,
  },
  {
    title: "O'sish Sur'ati",
    value: "45%",
    description: "Oylik foydalanuvchilar o'sishi",
    icon: TrendingUp,
  },
]

export function Statistics() {
  return (
    <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Bizning Yutuqlarimiz</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">Birgalikda erishgan natijalarimiz</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stat.value}</CardTitle>
                  <CardTitle className="text-lg text-gray-900 dark:text-white">{stat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{stat.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
