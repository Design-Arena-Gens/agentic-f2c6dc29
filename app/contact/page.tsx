import { getSessionUser } from '../../lib/auth';
import { ReservationForm } from '../../components/forms/ReservationForm';

export default async function ContactPage() {
  const user = await getSessionUser();

  return (
    <div className="bg-ebony">
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div>
            <p className="text-sm uppercase tracking-[0.6em] text-saffron">Reservations & Inquiries</p>
            <h1 className="mt-4 font-display text-5xl text-ivory">Reserve Your Evening</h1>
            <p className="mt-4 text-lg text-ivory/70">
              Whether it\'s an intimate proposal dinner or a corporate gala, our concierge team tailors each experience to your desires. Kindly share your details below.
            </p>
          </div>
          <div className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8">
            <ReservationForm userId={user?.id} />
          </div>
        </div>
        <aside className="space-y-6">
          <div className="rounded-3xl border border-ivory/10 bg-mahogany/30 p-8">
            <h2 className="font-display text-2xl text-saffron">Visit Us</h2>
            <p className="mt-3 text-sm text-ivory/70">
              Gairidhara Marg, Ward 2, Kathmandu, Nepal
            </p>
            <div className="mt-6 space-y-2 text-sm text-ivory/70">
              <p><strong className="text-saffron">Phone:</strong> +977-1-444-8899</p>
              <p><strong className="text-saffron">Email:</strong> concierge@ladocce.com.np</p>
              <p><strong className="text-saffron">Hours:</strong> Daily 5pm – 11pm</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-ivory/10">
            <iframe
              title="La Docce Kathmandu Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.296398972015!2d85.3240!3d27.7090!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190d5b52f6b5%3A0x8c3cb0f30caafd87!2sGairidhara%20Rd%2C%20Kathmandu!5e0!3m2!1sen!2snp!4v1716729600!5m2!1sen!2snp"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </aside>
      </section>
    </div>
  );
}
