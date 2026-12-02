import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface PolicyItem {
  label: string;
  description: string;
}

@Component({
  selector: 'app-brand-privacy-policy',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Header Hero Banner -->
    <section class="bg-brand-navy text-white py-16 sm:py-20 border-b border-slate-800 relative overflow-hidden">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
        <span class="animate-fade-in-down px-3.5 py-1.5 rounded-full bg-orange-500/20 text-brand-orange border border-orange-500/30 text-xs font-bold uppercase tracking-wider inline-block">
          Legal &amp; Data Protection
        </span>
        <h1 class="animate-fade-in-up delay-150 text-3xl sm:text-5xl font-extrabold tracking-tight">
          Privacy Policy &mdash; Brand Peoples
        </h1>
        <p class="animate-fade-in-up delay-250 text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-normal">
          Brand Peoples (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), operated by <strong class="text-white">forbrandpeoples Team</strong>, provides the Brand Peoples mobile application (<code class="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-xs">com.bp.brandpeoples_mobile</code>) and website (<a href="https://brandpeoples.com" target="_blank" rel="noopener noreferrer" class="text-orange-400 hover:underline font-semibold">https://brandpeoples.com</a>). This Privacy Policy explains how we collect, use, store, share, and delete your personal data when you use our app and services.
        </p>

        <!-- Effective & Last Updated Badges -->
        <div class="pt-3 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
          <span class="px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-slate-200">
            Effective Date: <strong class="text-amber-400">November 29, 2026</strong>
          </span>
          <span class="px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-slate-200">
            Last Updated: <strong class="text-emerald-400">December 2, 2026</strong>
          </span>
        </div>
      </div>
    </section>

    <!-- Main Policy Content -->
    <section class="py-12 sm:py-16 bg-slate-50">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        <!-- 1. Information We Collect -->
        <article class="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-slate-200 space-y-6">
          <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span class="w-9 h-9 rounded-xl bg-orange-100 text-brand-orange font-extrabold text-sm flex items-center justify-center shrink-0">1</span>
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">1. Information We Collect</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                To provide custom apparel manufacturing, design studio features, and order delivery, we collect the following categories of data:
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div *ngFor="let item of collectedData"
                 class="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-orange-200 transition-colors">
              <h3 class="text-sm font-bold text-slate-900 mb-1.5">{{ item.label }}</h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ item.description }}</p>
            </div>
          </div>
        </article>

        <!-- 2. How We Use Your Information -->
        <article class="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-slate-200 space-y-5">
          <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span class="w-9 h-9 rounded-xl bg-blue-100 text-brand-blue font-extrabold text-sm flex items-center justify-center shrink-0">2</span>
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">2. How We Use Your Information</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">We use the collected information strictly to:</p>
            </div>
          </div>

          <ul class="space-y-3">
            <li *ngFor="let useCase of usagePurposes" class="flex items-start gap-3 text-sm text-slate-700">
              <span class="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">&check;</span>
              <span class="leading-relaxed">{{ useCase }}</span>
            </li>
          </ul>
        </article>

        <!-- 3. Data Sharing & Third-Party Services -->
        <article class="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-slate-200 space-y-5">
          <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 font-extrabold text-sm flex items-center justify-center shrink-0">3</span>
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">3. Data Sharing &amp; Third-Party Services</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                We do not sell your personal information. We only share necessary data with trusted service providers that help us operate the app:
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div *ngFor="let partner of thirdPartyPartners"
                 class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
              <h3 class="text-sm font-bold text-slate-900 mb-1">{{ partner.label }}</h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ partner.description }}</p>
            </div>
          </div>
        </article>

        <!-- 4. Data Security & Encryption -->
        <article class="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-slate-200 space-y-4">
          <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span class="w-9 h-9 rounded-xl bg-cyan-100 text-cyan-700 font-extrabold text-sm flex items-center justify-center shrink-0">4</span>
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">4. Data Security &amp; Encryption</h2>
          </div>
          <p class="text-sm text-slate-700 leading-relaxed">
            All data transmitted between the Brand Peoples mobile app and our servers is encrypted in transit using <strong>HTTPS/TLS</strong>. Access to stored user data is restricted to authorized personnel for order fulfillment and customer support.
          </p>
        </article>

        <!-- 5. Data Retention & Account Deletion -->
        <article class="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-slate-200 space-y-6">
          <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span class="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 font-extrabold text-sm flex items-center justify-center shrink-0">5</span>
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">5. Data Retention &amp; Account Deletion</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                We retain your personal data only as long as your account is active or as needed to provide our services and comply with legal obligations.
              </p>
            </div>
          </div>

          <div class="space-y-4">
            <p class="text-sm text-slate-700 leading-relaxed">
              You may request permanent deletion of your account and associated personal data at any time&mdash;even if you have uninstalled the app&mdash;through any of the following methods:
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a href="https://brandpeoples.com/delete-account"
                 target="_blank"
                 rel="noopener noreferrer"
                 class="p-4 rounded-2xl bg-orange-50/70 border border-orange-200 hover:border-brand-orange transition-all block">
                <span class="text-[11px] font-bold uppercase tracking-wider text-brand-orange block mb-1">Web Deletion Portal</span>
                <span class="text-xs sm:text-sm font-bold text-slate-900 break-all">brandpeoples.com/delete-account</span>
              </a>

              <a href="mailto:hello@brandpeoples.com"
                 class="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 hover:border-brand-blue transition-all block">
                <span class="text-[11px] font-bold uppercase tracking-wider text-brand-blue block mb-1">Email</span>
                <span class="text-xs sm:text-sm font-bold text-slate-900 break-all">hello&#64;brandpeoples.com</span>
              </a>

              <a href="https://wa.me/919629986444"
                 target="_blank"
                 rel="noopener noreferrer"
                 class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 hover:border-emerald-500 transition-all block">
                <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block mb-1">WhatsApp Support</span>
                <span class="text-xs sm:text-sm font-bold text-slate-900">+91 96299 86444</span>
              </a>
            </div>
          </div>

          <div class="pt-2 space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900 uppercase tracking-wider">What is deleted vs. retained:</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/80">
                <strong class="text-xs font-extrabold uppercase tracking-wider text-rose-700 block mb-1.5">
                  Deleted (within 30 days)
                </strong>
                <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  User profile, phone number, email address, saved shipping addresses, custom design drafts/uploaded artwork, cart/wishlist data, and session/FCM tokens.
                </p>
              </div>
              <div class="p-4 rounded-2xl bg-slate-100/80 border border-slate-200">
                <strong class="text-xs font-extrabold uppercase tracking-wider text-slate-700 block mb-1.5">
                  Retained
                </strong>
                <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Historical order invoices, GST records, and payment transaction IDs are retained strictly as required by Indian tax, accounting, and audit laws.
                </p>
              </div>
            </div>

            <div class="pt-3 flex justify-end">
              <a routerLink="/brand/help/account-deletion"
                 class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors">
                <span>Open Account Deletion Help &amp; Request Form</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>
        </article>

        <!-- 6. Children's Privacy & 7. Changes -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article class="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200 space-y-3">
            <div class="flex items-center gap-3">
              <span class="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 font-extrabold text-sm flex items-center justify-center shrink-0">6</span>
              <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">6. Children&apos;s Privacy</h2>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">
              Our services are intended for general commerce and business/individual apparel buyers and are not directed at children under the age of 13 (or the applicable age of digital consent in your region). We do not knowingly collect personal data from children.
            </p>
          </article>

          <article class="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200 space-y-3">
            <div class="flex items-center gap-3">
              <span class="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 font-extrabold text-sm flex items-center justify-center shrink-0">7</span>
              <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">7. Changes to This Privacy Policy</h2>
            </div>
            <p class="text-sm text-slate-600 leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated &ldquo;Last Updated&rdquo; date.
            </p>
          </article>
        </div>

        <!-- 8. Contact Us -->
        <article class="bg-brand-navy text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 space-y-6">
          <div class="flex items-center gap-3 border-b border-slate-800 pb-4">
            <span class="w-9 h-9 rounded-xl bg-orange-500/20 text-brand-orange border border-orange-500/30 font-extrabold text-sm flex items-center justify-center shrink-0">8</span>
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-white">8. Contact Us</h2>
              <p class="text-xs sm:text-sm text-slate-300 mt-0.5">
                If you have questions or requests regarding your privacy or personal data, please contact:
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Developer / Business</span>
              <strong class="text-white">Brand Peoples (forbrandpeoples Team)</strong>
            </div>

            <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Email</span>
              <a href="mailto:hello@brandpeoples.com" class="text-amber-400 hover:text-amber-300 font-bold hover:underline break-all">
                hello&#64;brandpeoples.com
              </a>
            </div>

            <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Phone / WhatsApp</span>
              <a href="tel:+919629986444" class="text-emerald-400 hover:text-emerald-300 font-bold hover:underline">
                +91 96299 86444
              </a>
            </div>

            <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 sm:col-span-2 lg:col-span-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Location</span>
              <span class="text-slate-200 font-medium">Tiruppur &amp; Coimbatore, Tamil Nadu, India</span>
            </div>

            <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Website</span>
              <a href="https://brandpeoples.com" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:text-cyan-300 font-bold hover:underline break-all">
                https://brandpeoples.com
              </a>
            </div>
          </div>
        </article>

      </div>
    </section>
  `
})
export class BrandPrivacyPolicyComponent {
  readonly collectedData: PolicyItem[] = [
    {
      label: 'Personal Information',
      description: 'Name, mobile phone number, email address, user ID, and physical shipping/billing addresses.'
    },
    {
      label: 'Authentication Data',
      description: 'One-Time Password (OTP) verification records (via WhatsApp OTP) and Google Sign-In (OAuth) account identifiers.'
    },
    {
      label: 'Location Data',
      description: 'Approximate and precise location (when permitted) to detect delivery pincodes and help you pin your delivery address on the map.'
    },
    {
      label: 'Financial & Purchase Information',
      description: 'Order history, custom order details, and transaction references/invoices. (Note: Card, UPI, and banking credentials are processed directly by our PCI-DSS compliant payment gateway, PhonePe, and are not stored on our servers).'
    },
    {
      label: 'Photos, Files & Design Data',
      description: 'Images, logos, artwork, and vector/design files you upload in the customization studio, as well as profile photos, product review images, or refund request photos.'
    },
    {
      label: 'Messages',
      description: 'Customer support tickets and in-app order chat messages.'
    },
    {
      label: 'App Activity & Search History',
      description: 'In-app product search queries and app interactions to help you browse the catalog and improve app usability.'
    },
    {
      label: 'App Info, Performance & Device IDs',
      description: 'Crash logs, diagnostics, and Firebase Cloud Messaging (FCM) device push tokens used for order updates, app stability, and security.'
    }
  ];

  readonly usagePurposes: string[] = [
    'Create and manage your account using OTP or OAuth authentication.',
    'Process, manufacture, customize, and deliver your apparel and merchandise orders.',
    'Send order confirmations, production updates, and delivery notifications via WhatsApp, push notifications, or email.',
    'Respond to customer support inquiries, returns, and refund requests.',
    'Maintain app security, prevent fraud, and improve app performance and reliability.',
    'Comply with applicable legal, GST, tax, and accounting obligations.'
  ];

  readonly thirdPartyPartners: PolicyItem[] = [
    {
      label: 'Payment Processing',
      description: 'PhonePe Payment Gateway (for UPI, card, and netbanking checkout).'
    },
    {
      label: 'Authentication & Notifications',
      description: 'WhatsApp OTP / messaging providers and Google Firebase (Authentication, Cloud Messaging, Analytics, App Check).'
    },
    {
      label: 'Maps & Location',
      description: 'Google Maps / Geocoding services (for address selection).'
    },
    {
      label: 'Shipping & Logistics',
      description: 'Courier and delivery partners to fulfill physical orders.'
    }
  ];
}
