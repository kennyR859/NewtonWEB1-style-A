import React, { useState } from 'react';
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
    <div className="font-body text-[#334155]">
      <div className="bg-[#1E3A5F] text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to schedule a consultation or learn more.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                <h2 className="font-heading font-bold text-2xl text-[#1E3A5F] mb-6">Send us a Message</h2>

                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                    <div className="w-16 h-16 bg-green-100 text-[#059669] rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-[#1E3A5F] mb-2">Thank You!</h3>
                    <p className="text-[#64748B]">Your message has been sent. We will contact you shortly.</p>
                    <Button
                      variant="outline"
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
                            <FormLabel>Parent/Student Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input placeholder="john@example.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input placeholder="(201) 555-0123" {...field} />
                              </FormControl>
                              <FormMessage />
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
                              <FormLabel>Student Grade Level</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select Grade" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="elementary">Elementary (1-5)</SelectItem>
                                  <SelectItem value="middle">Middle School (6-8)</SelectItem>
                                  <SelectItem value="high">High School (9-12)</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Interested Subject</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select Subject" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="math">Mathematics</SelectItem>
                                  <SelectItem value="science">Science</SelectItem>
                                  <SelectItem value="english">English/Writing</SelectItem>
                                  <SelectItem value="test_prep">SAT/ACT Prep</SelectItem>
                                  <SelectItem value="counseling">College Counseling</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us more about your goals or questions..."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" className="w-full bg-[#1E3A5F] hover:bg-[#152943]" disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : "Send Message"}
                        {!isSubmitting && <Send size={16} className="ml-2" />}
                      </Button>
                    </form>
                  </Form>
                )}
              </div>
            </div>

            <div className="space-y-8">
              <Card className="bg-[#F8FAFC] border-none shadow-md">
                <CardContent className="p-8 space-y-6">
                  <h3 className="font-heading font-bold text-xl text-[#1E3A5F] mb-4">Contact Information</h3>

                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-full text-[#059669] shadow-sm">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-[#1E3A5F]">Address</p>
                      <p className="text-[#64748B]">2175 Lemoine Ave #304<br />Fort Lee, NJ 07024</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-full text-[#059669] shadow-sm">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-[#1E3A5F]">Phone</p>
                      <p className="text-[#64748B]">(201) 252-7252</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-full text-[#059669] shadow-sm">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-[#1E3A5F]">Email</p>
                      <p className="text-[#64748B]">Kenny@newtonschool.net</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-full text-[#059669] shadow-sm">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-[#1E3A5F]">Hours</p>
                      <p className="text-[#64748B]">Mon-Fri: 3:00 PM - 9:00 PM</p>
                      <p className="text-[#64748B]">Sat: 10:00 AM - 6:00 PM</p>
                      <p className="text-[#64748B] text-sm italic mt-1">(Closed Sundays)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-[300px] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.558368943644!2d-73.96886492415135!3d40.86632497137107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f6d0b64c0001%3A0x6c00000000000000!2s2175%20Lemoine%20Ave%20%23304%2C%20Fort%20Lee%2C%20NJ%2007024!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Newton School Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
