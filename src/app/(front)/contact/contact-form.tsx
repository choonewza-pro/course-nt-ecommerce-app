'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { RiCheckboxCircleLine as CheckCircle, RiLoader2Line as Loader2 } from '@remixicon/react'
import { toast } from 'sonner'
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { contactSchema, ContactFormValues } from '@/lib/validations/contact'

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isPending, startTransition] = useTransition()

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  })

  async function onSubmit(values: ContactFormValues) {
    startTransition(async () => {
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })

        const result = await response.json()

        if (!result.success) {
          throw new Error(result.error)
        }

        toast.success('ส่งข้อความเรียบร้อยแล้ว')
        form.reset()
        setIsSubmitted(true)
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง')
      }
    })
  }

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center text-center gap-6 py-8 font-['Nunito']">
        <div className="p-4 bg-green-100 rounded-full">
          <CheckCircle className="w-16 h-16 text-green-500" />
        </div>
        <div className="space-y-3">
          <h3 className="text-3xl font-bold font-['Fredoka'] text-foreground">ส่งข้อความสำเร็จ!</h3>
          <p className="text-muted-foreground text-lg max-w-sm mx-auto">
            เราได้รับข้อความของคุณแล้ว และจะติดต่อกลับโดยเร็วที่สุด
          </p>
        </div>
        <Button 
          variant="outline" 
          onClick={() => setIsSubmitted(false)}
          className="mt-4 px-8 py-6 rounded-[20px] text-lg font-semibold border-2 hover:bg-muted transition-all"
        >
          ส่งข้อความอีกครั้ง
        </Button>
      </div>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 font-['Nunito']">
        <div className="space-y-2 mb-8">
          <h3 className="text-2xl font-bold font-['Fredoka'] text-foreground">ส่งข้อความหาเรา</h3>
          <p className="text-muted-foreground">กรอกข้อมูลด้านล่าง แล้วเราจะรีบตอบกลับครับ!</p>
        </div>

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="text-lg font-semibold font-['Fredoka']">ชื่อของคุณ</FormLabel>
              <FormControl>
                <Input 
                  placeholder="กรอกชื่อของคุณ" 
                  {...field} 
                  className="h-12 rounded-[20px] border-2 focus:ring-4 focus:ring-[#3B82F6]/30 transition-all text-base"
                />
              </FormControl>
              <FormMessage className="text-sm font-medium" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="text-lg font-semibold font-['Fredoka']">Email</FormLabel>
              <FormControl>
                <Input 
                  type="email" 
                  placeholder="example@email.com" 
                  {...field} 
                  className="h-12 rounded-[20px] border-2 focus:ring-4 focus:ring-[#3B82F6]/30 transition-all text-base"
                />
              </FormControl>
              <FormMessage className="text-sm font-medium" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="text-lg font-semibold font-['Fredoka']">ข้อความ</FormLabel>
              <FormControl>
                <Textarea 
                  rows={5} 
                  placeholder="พิมพ์ข้อความที่ต้องการ..." 
                  {...field} 
                  className="rounded-[20px] border-2 focus:ring-4 focus:ring-[#3B82F6]/30 transition-all text-base"
                />
              </FormControl>
              <FormMessage className="text-sm font-medium" />
            </FormItem>
          )}
        />
        <Button 
          type="submit" 
          className="w-full h-14 rounded-[20px] text-xl font-bold font-['Fredoka'] bg-[#EF4444] hover:bg-[#DC2626] text-white shadow-[0_4px_0_0_#B91C1C] active:shadow-none active:translate-y-1 transition-all" 
          disabled={isPending}
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-6 w-6 animate-spin" />
              กำลังส่ง...
            </>
          ) : (
            'ส่งข้อความเลย!'
          )}
        </Button>
      </form>
    </Form>
  )
}
