'use client';

import { motion } from 'framer-motion';
import { AgenticWorkflow } from '@/components/agentic-workflow';
import { DataStream } from '@/components/data-stream';

const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    description:
      'We offer custom web development in Mauritius, building fast, secure, and scalable websites using modern frameworks like React and Next.js.',
    bullets: ['E-commerce solutions', 'Business portals', 'Unique Web Apps'],
    serviceUrl: 'https://www.metabox.mu/we-do/web-development-services/',
    projectsUrl: 'https://www.metabox.mu/our-projects/?e-filter-3ee713b-post_tag=development/#mbx-projects'
  },
  {
    icon: '📱',
    title: 'Mobile App Development',
    description:
      'Specializing in iOS and Android development using Flutter. We create intuitive, high-performance applications that help organizations engage their audience and expand their reach.',
    bullets: [],
    serviceUrl: 'https://www.metabox.mu/we-do/mobile-app-development-services/',
    projectsUrl: 'https://www.metabox.mu/we-did/?e-filter-d986d77-post_tag=enterprise-system'
  },
  {
    icon: '⚙️',
    title: 'Enterprise Systems (ERP)',
    description:
      'We implement and customize ERP solutions to streamline operations. From automating workflows to integrating data across departments, we use leading platforms like Zoho to help you make informed decisions.',
    bullets: [],
    serviceUrl: 'https://www.metabox.mu/we-do/enterprise-system-services/',
    projectsUrl: 'https://www.metabox.mu/we-did/?e-filter-d986d77-post_tag=enterprise-system'
  },
  {
    icon: '🧾',
    title: 'MRA E-Invoicing',
    description:
      'As an official EBS provider in Mauritius, MetaBox ensures your business meets MRA requirements with ease. We handle complete setup and integration so you can stay compliant.',
    bullets: [],
    serviceUrl: 'https://www.metabox.mu/we-do/e-invoicing-services/',
    projectsUrl: 'https://www.metabox.mu/we-did/?e-filter-d986d77-post_tag=videography'
  }
];

const portfolio = [
  {
    name: 'Nairaa’s Art and Crafts',
    type: 'Web Development',
    href: 'https://www.metabox.mu/nairaas-art-and-crafts/'
  },
  {
    name: 'Hadya Fhair Beauty',
    type: 'Web Development',
    href: 'https://www.metabox.mu/hadya-fhair-beauty/'
  },
  {
    name: 'Teck D’Or',
    type: 'Enterprise System',
    href: 'https://www.metabox.mu/teck-dor/'
  },
  {
    name: 'Arcus Archery Supplies',
    type: 'Web Development',
    href: 'https://www.metabox.mu/arcus-best-archery-supplies/'
  },
  {
    name: 'Sweets O’Clock',
    type: 'Web Development',
    href: 'https://www.metabox.mu/sweets-oclock/'
  }
];

function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-neon/35 bg-black/30 p-6 shadow-panel backdrop-blur ${className}`}>{children}</section>;
}

export default function HomePage() {
  return (
    <main className="relative min-h-screen px-6 py-6 md:px-12">
      <DataStream />

      <nav className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between rounded-xl border border-neon/30 bg-black/30 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <img
            src="https://www.metabox.mu/wp-content/uploads/2025/08/MBX-LOGO-09-e2baf3.svg"
            alt="MetaBox.mu"
            className="h-9 w-auto"
          />
          <span className="font-display text-xs uppercase tracking-[0.2em] text-neon/90">Agentic Dark</span>
        </div>
        <a href="#automator" className="rounded-md border border-neon/50 px-3 py-2 text-xs uppercase tracking-[0.14em] text-white transition hover:bg-neon/15">
          Launch Automator
        </a>
      </nav>

      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-6xl flex-col gap-6">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="rounded-2xl border border-neon/40 bg-black/35 p-7 shadow-panel"
        >
          <p className="font-display text-sm uppercase tracking-[0.2em] text-neon">MetaBox | Digital Solutions & System Integration</p>
          <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl">Web Developer | Mobile App Builder | System Integrator | Zoho Specialist</h1>
          <p className="mt-4 max-w-4xl text-lg text-white/85">
            We build <strong>bespoke web platforms</strong>, develop <strong>intuitive mobile apps</strong>, and <strong>implement solutions</strong> to streamline your business operations.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="tel:+23057019002" className="rounded-md bg-neon px-4 py-2 font-display text-sm uppercase tracking-[0.1em] text-[#04100d] shadow-neon transition hover:brightness-110">
              Call Us
            </a>
            <a href="https://www.metabox.mu/lets-talk/" target="_blank" rel="noreferrer" className="rounded-md border border-neon/50 px-4 py-2 font-display text-sm uppercase tracking-[0.1em] text-white transition hover:bg-neon/15">
              Let&apos;s Talk
            </a>
          </div>
        </motion.section>

        <Panel>
          <h2 className="font-display text-2xl uppercase tracking-[0.12em] text-neon">Who We Are</h2>
          <p className="mt-3 text-lg text-white/85">
            At <strong>MetaBox</strong>, our experienced team of developers and integrators is dedicated to delivering <strong>high-quality digital solutions</strong>. We believe in building strong client partnerships founded on <strong>Trust</strong>, applying <strong>disciplined development practices</strong>, and constantly <strong>learning</strong> new ways to meet your specific needs.
          </p>
          <p className="mt-3 text-white/85">
            <strong>Our Purpose:</strong> To build and implement reliable digital tools designed to improve your business&apos;s efficiency and performance.
          </p>
          <a href="https://www.metabox.mu/we-are/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-neon underline underline-offset-4">
            Find out more about us
          </a>
        </Panel>

        <Panel>
          <h2 className="font-display text-2xl uppercase tracking-[0.12em] text-neon">What We Do</h2>
          <p className="mt-2 text-white/80">We equip your business with the digital tools and operational efficiencies it needs to thrive.</p>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <div key={service.title} className="rounded-xl border border-neon/30 bg-ink/85 p-4">
                <h3 className="font-display text-lg text-white">{service.icon} {service.title}</h3>
                <p className="mt-2 text-white/80">{service.description}</p>
                {service.bullets.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-white/80">
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>• {bullet}</li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-3 text-sm">
                  <a href={service.serviceUrl} target="_blank" rel="noreferrer" className="text-neon underline underline-offset-4">Our Services</a>
                  <a href={service.projectsUrl} target="_blank" rel="noreferrer" className="text-neon underline underline-offset-4">Our Projects</a>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <h2 className="font-display text-2xl uppercase tracking-[0.12em] text-neon">Zoho Partnership</h2>
          <p className="mt-3 text-white/85">
            MetaBox is a trusted <strong>Zoho Partner in Mauritius</strong>. We configure and integrate over <strong>55+ Zoho applications</strong> including Sales, CRM, Finance, and HR to match your unique business needs.
          </p>
          <img src="https://www.metabox.mu/wp-content/uploads/2024/12/20241213_124350.gif" alt="Zoho Logo" className="mt-4 h-16 w-auto rounded-md border border-neon/30 bg-white/90 p-2" />
          <a href="https://www.metabox.mu/zoho/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-neon underline underline-offset-4">
            Discover Zoho Solutions
          </a>
        </Panel>

        <Panel>
          <h2 className="font-display text-2xl uppercase tracking-[0.12em] text-neon">Our Portfolio (We Did)</h2>
          <p className="mt-2 text-white/80">Explore how we&apos;ve delivered results for businesses in Mauritius and internationally.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {portfolio.map((item) => (
              <a key={item.name} href={item.href} target="_blank" rel="noreferrer" className="rounded-lg border border-neon/30 bg-ink/85 p-3 transition hover:border-neon/70 hover:bg-ink">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-sm text-neon/90">{item.type}</p>
              </a>
            ))}
          </div>
          <a href="https://www.metabox.mu/we-did/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-neon underline underline-offset-4">
            View All Projects
          </a>
        </Panel>

        <AgenticWorkflow />

        <Panel>
          <h2 className="font-display text-2xl uppercase tracking-[0.12em] text-neon">Contact Us</h2>
          <div className="mt-4 flex flex-wrap gap-4 text-white/90">
            <a href="https://m.me/metaboxmu" target="_blank" rel="noreferrer" className="rounded-md border border-neon/40 px-3 py-2 transition hover:bg-neon/10">Facebook Messenger</a>
            <a href="mailto:contact@metabox.mu" className="rounded-md border border-neon/40 px-3 py-2 transition hover:bg-neon/10">Email Us</a>
            <a href="https://www.metabox.mu/lets-talk/" target="_blank" rel="noreferrer" className="rounded-md border border-neon/40 px-3 py-2 transition hover:bg-neon/10">Let&apos;s Talk</a>
          </div>
        </Panel>
      </div>
    </main>
  );
}
