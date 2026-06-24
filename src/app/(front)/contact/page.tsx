import { RiMailLine as Mail, RiPhoneLine as Phone, RiTimeLine as Clock } from '@remixicon/react'
import { Separator } from '@/components/ui/separator'
import ContactForm from './contact-form'

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-24 font-['Nunito']">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl font-['Fredoka'] text-[#EF4444]">
            ติดต่อเรา
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-['Nunito']">
            มีคำถามหรือต้องการข้อมูลเพิ่มเติม? เรายินดีให้คำปรึกษาและช่วยเหลือคุณในทุกขั้นตอน
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col justify-between space-y-10 h-full">
            <div className="space-y-8">
              <div className="flex items-start gap-5 group">
                <div className="p-4 bg-[#EF4444]/10 rounded-[20px] text-[#EF4444] transition-all group-hover:bg-[#EF4444] group-hover:text-white group-hover:scale-110 shadow-sm shrink-0">
                  <Mail className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-xl font-['Fredoka']">อีเมล</p>
                  <p className="text-muted-foreground text-lg">contact@example.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group">
                <div className="p-4 bg-[#EF4444]/10 rounded-[20px] text-[#EF4444] transition-all group-hover:bg-[#EF4444] group-hover:text-white group-hover:scale-110 shadow-sm shrink-0">
                  <Phone className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-xl font-['Fredoka']">เบอร์โทรศัพท์</p>
                  <p className="text-muted-foreground text-lg">02-xxx-xxxx</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group">
                <div className="p-4 bg-[#EF4444]/10 rounded-[20px] text-[#EF4444] transition-all group-hover:bg-[#EF4444] group-hover:text-white group-hover:scale-110 shadow-sm shrink-0">
                  <Clock className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-xl font-['Fredoka']">เวลาทำการ</p>
                  <p className="text-muted-foreground text-lg">จันทร์ - ศุกร์: 09:00 - 18:00</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <Separator className="opacity-30" />
              <div className="rounded-[20px] bg-[#FEF3C7] p-6 border-2 border-[#FACC15]/30 shadow-sm">
                <p className="text-foreground/80 leading-relaxed text-lg font-medium">
                  คุณสามารถส่งข้อความหาเราผ่านทางฟอร์มด้านขวา หรือติดต่อผ่านทางช่องทางด้านบน 
                  เราจะพยายามตอบกลับคุณให้เร็วที่สุดเท่าที่จะเป็นไปได้
                </p>
              </div>
            </div>
          </div>

          <div className="relative group h-full">
            <div className="absolute -inset-2 bg-gradient-to-r from-[#EF4444]/20 to-[#3B82F6]/20 rounded-[28px] blur-xl opacity-50 group-hover:opacity-80 transition duration-1000"></div>
            <div className="relative bg-[#F9FAFB] p-8 md:p-10 rounded-[20px] border-2 border-gray-200 shadow-[6px_6px_0px_0px_#D1D5DB] h-full flex flex-col transition-transform hover:-translate-y-1">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

