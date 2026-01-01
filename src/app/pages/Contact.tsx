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
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  grade: z.string({ required_error: "Please select a grade level." }),
  subject: z.string({ required_error: "Please select a subject of interest." }),
  message: z.string().optional(),
});

export default function Contact() {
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
      toast.success("Message sent successfully! We'll get back to you soon.");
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
            Contact <span className="text-[#ff00aa]">Us</span>
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to schedule a consultation or learn more.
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
                <h2 className="font-heading font-bold text-2xl text-white mb-6">Send us a Message</h2>

                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                    <div className="w-16 h-16 bg-[#00ff88]/10 text-[#00ff88] rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,255,136,0.3)]">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Thank You!</h3>
                    <p className="text-gray-400">Your message has been sent. We will contact you shortly.</p>
                    <Button
                      variant="neon"
                      className="mt-6"
                      onClick={() => setIsSuccess(false)}
                    >
                      Send Another Message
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
                            <FormLabel className="text-gray-300">Parent/Student Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="John Doe"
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
                              <FormLabel className="text-gray-300">Email</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="john@example.com"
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
                              <FormLabel className="text-gray-300">Phone Number</FormLabel>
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
                              <FormLabel className="text-gray-300">Student Grade Level</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                                    <SelectValue placeholder="Select Grade" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-[#12121a] border-white/10">
                                  <SelectItem value="elementary" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">Elementary (1-5)</SelectItem>
                                  <SelectItem value="middle" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">Middle School (6-8)</SelectItem>
                                  <SelectItem value="high" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">High School (9-12)</SelectItem>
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
                              <FormLabel className="text-gray-300">Interested Subject</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                                    <SelectValue placeholder="Select Subject" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-[#12121a] border-white/10">
                                  <SelectItem value="math" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">Mathematics</SelectItem>
                                  <SelectItem value="science" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">Science</SelectItem>
                                  <SelectItem value="english" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">English/Writing</SelectItem>
                                  <SelectItem value="test_prep" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">SAT/ACT Prep</SelectItem>
                                  <SelectItem value="counseling" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">College Counseling</SelectItem>
                                  <SelectItem value="other" className="text-gray-300 focus:bg-[#00f0ff]/10 focus:text-[#00f0ff]">Other</SelectItem>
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
                            <FormLabel className="text-gray-300">Message (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us more about your goals or questions..."
                                className="min-h-[120px] bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-[#00f0ff] focus:ring-[#00f0ff]/20"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-[#ff00aa]" />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" variant="neonFilled" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : "Send Message"}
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
                  <h3 className="font-heading font-bold text-xl text-white mb-4">Contact Information</h3>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#00f0ff]/10 p-3 rounded-full text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-white">Address</p>
                      <p className="text-gray-400">2175 Lemoine Ave #304<br />Fort Lee, NJ 07024</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#9d4edd]/10 p-3 rounded-full text-[#9d4edd] shadow-[0_0_15px_rgba(157,78,221,0.2)]">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-white">Phone</p>
                      <p className="text-gray-400">(201) 252-7252</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#ff00aa]/10 p-3 rounded-full text-[#ff00aa] shadow-[0_0_15px_rgba(255,0,170,0.2)]">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-white">Email</p>
                      <p className="text-gray-400">Kenny@newtonschool.net</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-[#00ff88]/10 p-3 rounded-full text-[#00ff88] shadow-[0_0_15px_rgba(0,255,136,0.2)]">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-white">Hours</p>
                      <p className="text-gray-400">Mon-Fri: 3:00 PM - 9:00 PM</p>
                      <p className="text-gray-400">Sat: 10:00 AM - 6:00 PM</p>
                      <p className="text-gray-500 text-sm italic mt-1">(Closed Sundays)</p>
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
                  title="Newton School Location"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
