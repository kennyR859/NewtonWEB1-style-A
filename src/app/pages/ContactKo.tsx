import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../components/ui/form';
import { Card, CardContent } from '../components/ui/card';
import { toast } from 'sonner';

const formSchema = z.object({
  name: z.string().min(2, { message: "이름은 2자 이상이어야 합니다." }),
  email: z.string().email({ message: "유효한 이메일 주소를 입력해주세요." }),
  phone: z.string().min(10, { message: "유효한 전화번호를 입력해주세요." }),
  grade: z.string({ required_error: "학년을 선택해주세요." }),
  subject: z.string({ required_error: "관심 과목을 선택해주세요." }),
  message: z.string().optional(),
});

export default function ContactKo() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setTimeout(() => {
      console.log(values);
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success("메시지가 성공적으로 전송되었습니다! 곧 연락드리겠습니다.");
      form.reset();
    }, 1500);
  }

  return (
    <div className="font-body text-gray-300 bg-[#0a0a0f]">
      {/* Hero Section */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#ff00aa]/10 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-4xl md:text-5xl mb-4 text-white"
          >
            <span className="text-[#ff00aa]">연락처</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            궁금한 점이 있으신가요? 상담 예약이나 자세한 정보를 위해 문의해 주세요.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card variant="glass" className="p-8">
                <h2 className="font-heading font-bold text-2xl text-white mb-6">메시지 보내기</h2>

                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                    <div className="w-16 h-16 bg-[#00ff88]/10 text-[#00ff88] rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,255,136,0.3)]">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">감사합니다!</h3>
                    <p className="text-gray-400">메시지가 전송되었습니다. 곧 연락드리겠습니다.</p>
                    <Button
                      variant="neon"
                      className="mt-6"
                      onClick={() => setIsSuccess(false)}
                    >
                      다른 메시지 보내기
                    </Button>
                  </div>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-300">학부모/학생 이름</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="홍길동"
                                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#00f0ff] focus:ring-[#00f0ff]/20"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-[#ff00aa]" />
                          </FormItem>
                        )}
                      />

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-300">이메일</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="example@email.com"
                                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#00f0ff] focus:ring-[#00f0ff]/20"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage className="text-[#ff00aa]" />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-300">전화번호</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="(201) 555-0123"
                                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#00f0ff] focus:ring-[#00f0ff]/20"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage className="text-[#ff00aa]" />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="grade"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-300">학년</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                                    <SelectValue placeholder="학년 선택" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-[#12121a] border-white/10">
                                  <SelectItem value="elementary" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">초등학교 (1-5학년)</SelectItem>
                                  <SelectItem value="middle" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">중학교 (6-8학년)</SelectItem>
                                  <SelectItem value="high" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">고등학교 (9-12학년)</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage className="text-[#ff00aa]" />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-300">관심 과목</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                                    <SelectValue placeholder="과목 선택" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-[#12121a] border-white/10">
                                  <SelectItem value="math" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">수학</SelectItem>
                                  <SelectItem value="science" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">과학</SelectItem>
                                  <SelectItem value="english" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">영어/작문</SelectItem>
                                  <SelectItem value="test_prep" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">SAT/ACT 준비</SelectItem>
                                  <SelectItem value="counseling" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">대학 입학 상담</SelectItem>
                                  <SelectItem value="other" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">기타</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage className="text-[#ff00aa]" />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-300">메시지 (선택사항)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="목표나 질문에 대해 더 알려주세요..."
                                className="min-h-[120px] bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#00f0ff] focus:ring-[#00f0ff]/20"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-[#ff00aa]" />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" variant="neonFilled" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "전송 중..." : "메시지 보내기"}
                        {!isSubmitting && <Send size={16} className="ml-2" />}
                      </Button>
                    </form>
                  </Form>
                )}
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <Card variant="glass">
                <CardContent className="p-8 space-y-6">
                  <h3 className="font-heading font-bold text-xl text-white mb-4">연락처 정보</h3>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#00f0ff]/10 p-3 rounded-full text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-white">주소</p>
                      <p className="text-gray-400">2175 Lemoine Ave #304<br />Fort Lee, NJ 07024</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#9d4edd]/10 p-3 rounded-full text-[#9d4edd] shadow-[0_0_15px_rgba(157,78,221,0.2)]">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-white">전화</p>
                      <p className="text-gray-400">(201) 252-7252</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#ff00aa]/10 p-3 rounded-full text-[#ff00aa] shadow-[0_0_15px_rgba(255,0,170,0.2)]">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-white">이메일</p>
                      <p className="text-gray-400">Kenny@newtonschool.net</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#00ff88]/10 p-3 rounded-full text-[#00ff88] shadow-[0_0_15px_rgba(0,255,136,0.2)]">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-white">운영 시간</p>
                      <p className="text-gray-400">월-금: 오후 3:00 - 오후 9:00</p>
                      <p className="text-gray-400">토: 오전 10:00 - 오후 6:00</p>
                      <p className="text-gray-500 text-sm italic mt-1">(일요일 휴무)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="rounded-2xl overflow-hidden border border-white/10 h-[300px] relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent z-10 pointer-events-none opacity-30" />
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.558368943644!2d-73.96886492415135!3d40.86632497137107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f6d0b64c0001%3A0x6c00000000000000!2s2175%20Lemoine%20Ave%20%23304%2C%20Fort%20Lee%2C%20NJ%2007024!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="뉴턴스쿨 위치"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
