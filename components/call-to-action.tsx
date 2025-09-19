import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, MessageCircle, Users, Lightbulb } from "lucide-react"
import Link from "next/link"

export function CallToAction() {
  return (
    <section className="py-20 px-4 bg-blue-600 dark:bg-blue-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Bugun O'zgarishni Boshlang</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Sizning ovozingiz muhim. Jamiyatni yaxshilash uchun birgalikda harakat qilaylik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white/10 border-white/20 text-white">
            <CardContent className="p-6 text-center">
              <MessageCircle className="h-12 w-12 mx-auto mb-4 text-blue-200" />
              <h3 className="text-xl font-semibold mb-2">Forum</h3>
              <p className="text-blue-100 mb-4">Muammolarni muhokama qiling va yechim toping</p>
              <Button asChild variant="secondary" size="sm">
                <Link href="/forum">Forumga Kirish</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 text-white">
            <CardContent className="p-6 text-center">
              <Users className="h-12 w-12 mx-auto mb-4 text-blue-200" />
              <h3 className="text-xl font-semibold mb-2">Jamoa</h3>
              <p className="text-blue-100 mb-4">Bir xil fikrdagi odamlar bilan bog'laning</p>
              <Button asChild variant="secondary" size="sm">
                <Link href="/community">Jamoaga Qo'shilish</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 text-white">
            <CardContent className="p-6 text-center">
              <Lightbulb className="h-12 w-12 mx-auto mb-4 text-blue-200" />
              <h3 className="text-xl font-semibold mb-2">Yechimlar</h3>
              <p className="text-blue-100 mb-4">O'z g'oyalaringizni baham ko'ring</p>
              <Button asChild variant="secondary" size="sm">
                <Link href="/solutions">G'oya Berish</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link href="/register">
              Ro'yxatdan O'tish <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
