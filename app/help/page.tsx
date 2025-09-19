import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Yordam So'rash</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Sizga yordam kerak bo'lsa, biz bilan bog'laning. Har qanday muammo bo'yicha maslahat beramiz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Yordam So'rash Shakli</CardTitle>
                <CardDescription>Muammoingizni batafsil yozing, biz tez orada javob beramiz</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Ism</Label>
                    <Input id="firstName" placeholder="Ismingizni kiriting" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Familiya</Label>
                    <Input id="lastName" placeholder="Familiyangizni kiriting" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="email@example.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input id="phone" type="tel" placeholder="+998 90 123 45 67" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Muammo Turi</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Muammo turini tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unemployment">Ishsizlik</SelectItem>
                      <SelectItem value="education">Ta'lim</SelectItem>
                      <SelectItem value="healthcare">Sog'liqni saqlash</SelectItem>
                      <SelectItem value="disability">Nogironlar huquqlari</SelectItem>
                      <SelectItem value="environment">Atrof-muhit</SelectItem>
                      <SelectItem value="other">Boshqa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Muammo Tavsifi</Label>
                  <Textarea id="message" placeholder="Muammoingizni batafsil yozing..." className="min-h-32" />
                </div>

                <Button className="w-full" size="lg">
                  Yuborish
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Bog'lanish Ma'lumotlari</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Telefon</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">+998 71 123 45 67</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">info@ijtimoiy.uz</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Manzil</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Toshkent, O'zbekiston</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Ish Vaqti</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Dush-Juma: 9:00-18:00</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tezkor Yordam</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Phone className="h-4 w-4 mr-2" />
                  Favqulodda Yordam: 1050
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Mail className="h-4 w-4 mr-2" />
                  Onlayn Chat
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <MapPin className="h-4 w-4 mr-2" />
                  Yaqin Ofisni Topish
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
