import React from 'react';

export default function Policy() {
  return (
    <div className="font-body text-[#334155]">
      <div className="bg-[#1E3A5F] text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="font-heading font-bold text-3xl md:text-4xl">School Policies</h1>
          <p className="text-blue-100 mt-2">Last updated: December 2024</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12 flex flex-col md:flex-row gap-12">
        <aside className="md:w-1/4">
          <nav className="sticky top-24 space-y-2">
            <a href="#enrollment" className="block text-[#1E3A5F] hover:text-[#2563EB] font-medium">Enrollment Policy</a>
            <a href="#cancellation" className="block text-[#64748B] hover:text-[#2563EB]">Cancellation & Refunds</a>
            <a href="#attendance" className="block text-[#64748B] hover:text-[#2563EB]">Attendance</a>
            <a href="#privacy" className="block text-[#64748B] hover:text-[#2563EB]">Privacy Policy</a>
          </nav>
        </aside>

        <div className="md:w-3/4 space-y-12">
          <section id="enrollment" className="scroll-mt-24">
            <h2 className="font-heading font-bold text-2xl text-[#1E3A5F] mb-4">Enrollment Policy</h2>
            <div className="prose text-[#64748B]">
              <p>
                Enrollment at Newton School is subject to availability and a diagnostic assessment. We reserve the right to place students in the class level that best suits their academic needs.
              </p>
              <p className="mt-4">
                Registration fees are non-refundable and must be paid upon enrollment to secure a student's spot.
              </p>
            </div>
          </section>

          <section id="cancellation" className="scroll-mt-24">
            <h2 className="font-heading font-bold text-2xl text-[#1E3A5F] mb-4">Cancellation & Refund Policy</h2>
            <div className="prose text-[#64748B]">
              <p>
                <strong>Private Tutoring:</strong> Cancellations must be made at least 24 hours in advance. Late cancellations will be charged the full session rate.
              </p>
              <p className="mt-4">
                <strong>Group Classes:</strong> Tuition is non-refundable after the first week of classes. Pro-rated refunds may be available for medical emergencies with documentation.
              </p>
            </div>
          </section>

          <section id="attendance" className="scroll-mt-24">
            <h2 className="font-heading font-bold text-2xl text-[#1E3A5F] mb-4">Attendance</h2>
            <div className="prose text-[#64748B]">
              <p>
                Regular attendance is crucial for academic progress. Students are expected to arrive on time and be prepared for class.
              </p>
              <p className="mt-4">
                For group classes, missed sessions cannot be refunded or rescheduled individually. However, students may attend a make-up session if an equivalent class is available during the same week.
              </p>
            </div>
          </section>

          <section id="privacy" className="scroll-mt-24">
            <h2 className="font-heading font-bold text-2xl text-[#1E3A5F] mb-4">Privacy Policy</h2>
            <div className="prose text-[#64748B]">
              <p>
                Newton School respects the privacy of our students and families. We do not share personal information with third parties without consent, except as required by law.
              </p>
              <p className="mt-4">
                We may use student achievements (e.g., college acceptances, test scores) for marketing purposes, but will always obtain permission before using full names or photos.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
