import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-brand-account-deletion',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- Header Hero Banner -->
    <section class="bg-brand-navy text-white py-16 sm:py-20 border-b border-slate-800 relative overflow-hidden">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
        <span class="animate-fade-in-down px-3.5 py-1.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider inline-block">
          Account &amp; Data Deletion Help
        </span>
        <h1 class="animate-fade-in-up delay-150 text-3xl sm:text-5xl font-extrabold tracking-tight">
          Account Deletion &mdash; Brand Peoples
        </h1>
        <p class="animate-fade-in-up delay-250 text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-normal">
          Permanent account and personal data deletion instructions and request portal for the <strong class="text-white">Brand Peoples</strong> mobile app (<code class="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-xs">com.bp.brandpeoples_mobile</code>) and website (<a href="https://brandpeoples.com" target="_blank" rel="noopener noreferrer" class="text-orange-400 hover:underline font-semibold">https://brandpeoples.com</a>), operated by <strong class="text-white">forbrandpeoples Team</strong>.
        </p>

        <div class="pt-3 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
          <span class="px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-slate-200">
            Processing Window: <strong class="text-emerald-400">Within 30 Days</strong>
          </span>
          <span class="px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-slate-200">
            Works even if app is uninstalled
          </span>
        </div>
      </div>
    </section>

    <!-- Main Deletion Portal & Instructions -->
    <section class="py-12 sm:py-16 bg-slate-50">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        <!-- 1. Deletion Methods -->
        <article class="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-slate-200 space-y-6">
          <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span class="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 font-extrabold text-sm flex items-center justify-center shrink-0">1</span>
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">How to Request Account Deletion</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                You may request permanent deletion of your account and associated personal data at any time&mdash;even if you have uninstalled the app&mdash;using any method below:
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="https://brandpeoples.com/delete-account"
               target="_blank"
               rel="noopener noreferrer"
               class="p-5 rounded-2xl bg-orange-50/70 border border-orange-200 hover:border-brand-orange transition-all block">
              <span class="text-[11px] font-bold uppercase tracking-wider text-brand-orange block mb-1.5">Option A &bull; Web Portal</span>
              <h3 class="text-sm font-extrabold text-slate-900 mb-1">Brand Peoples Web Portal</h3>
              <p class="text-xs text-slate-600 leading-relaxed mb-2">
                Submit your registered phone number or email directly via the official deletion portal.
              </p>
              <span class="text-xs font-bold text-brand-orange break-all">brandpeoples.com/delete-account &rarr;</span>
            </a>

            <a href="mailto:hello@brandpeoples.com?subject=Account%20Deletion%20Request%20-%20Brand%20Peoples"
               class="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 hover:border-brand-blue transition-all block">
              <span class="text-[11px] font-bold uppercase tracking-wider text-brand-blue block mb-1.5">Option B &bull; Email</span>
              <h3 class="text-sm font-extrabold text-slate-900 mb-1">Email Support Desk</h3>
              <p class="text-xs text-slate-600 leading-relaxed mb-2">
                Email us from your registered address or share your registered mobile number for verification.
              </p>
              <span class="text-xs font-bold text-brand-blue break-all">hello&#64;brandpeoples.com &rarr;</span>
            </a>

            <a href="https://wa.me/919629986444?text=Hello%20Brand%20Peoples%20Team%2C%20I%20would%20like%20to%20request%20permanent%20deletion%20of%20my%20Brand%20Peoples%20account."
               target="_blank"
               rel="noopener noreferrer"
               class="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 hover:border-emerald-500 transition-all block">
              <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block mb-1.5">Option C &bull; WhatsApp</span>
              <h3 class="text-sm font-extrabold text-slate-900 mb-1">WhatsApp Support</h3>
              <p class="text-xs text-slate-600 leading-relaxed mb-2">
                Send a message from your registered WhatsApp number to verify ownership and delete your account.
              </p>
              <span class="text-xs font-bold text-emerald-700">+91 96299 86444 &rarr;</span>
            </a>
          </div>
        </article>

        <!-- 2. Interactive Deletion Request Form (Generates Email or WhatsApp Request) -->
        <article class="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-slate-200 space-y-6">
          <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span class="w-9 h-9 rounded-xl bg-orange-100 text-brand-orange font-extrabold text-sm flex items-center justify-center shrink-0">2</span>
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">Submit Account Deletion Request</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                Enter your registered Brand Peoples account details below to dispatch your deletion request directly via Email or WhatsApp.
              </p>
            </div>
          </div>

          <form (submit)="onEmailRequest($event)" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Registered Full Name *</label>
                <input type="text"
                       [(ngModel)]="formData.name"
                       name="name"
                       placeholder="Enter your name"
                       required
                       class="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all" />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Registered Phone / WhatsApp *</label>
                <input type="tel"
                       [(ngModel)]="formData.phone"
                       name="phone"
                       placeholder="+91 9XXXXXXXXX"
                       required
                       class="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all" />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Registered Email (Google Sign-In / Account Email)</label>
                <input type="email"
                       [(ngModel)]="formData.email"
                       name="email"
                       placeholder="you@example.com"
                       class="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all" />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Reason (Optional)</label>
                <input type="text"
                       [(ngModel)]="formData.reason"
                       name="reason"
                       placeholder="No longer using the app / privacy preference"
                       class="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all" />
              </div>
            </div>

            <div class="pt-2 flex flex-col sm:flex-row gap-3">
              <button type="submit"
                      class="btn-shimmer hover-lift-sm active:scale-95 flex-1 py-3.5 px-6 text-sm font-bold text-white bg-brand-orange hover:bg-orange-600 rounded-xl shadow-lg shadow-orange-500/20 transition-all text-center cursor-pointer">
                Send Deletion Request via Email &rarr;
              </button>

              <button type="button"
                      (click)="onWhatsAppRequest()"
                      class="hover-lift-sm active:scale-95 flex-1 py-3.5 px-6 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-lg shadow-emerald-600/20 transition-all text-center cursor-pointer">
                Send Request via WhatsApp (+91 96299 86444)
              </button>
            </div>

            <div *ngIf="confirmationMessage()" class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold animate-fadeIn">
              {{ confirmationMessage() }}
            </div>
          </form>
        </article>

        <!-- 3. What Data Is Deleted vs. Retained -->
        <article class="bg-white rounded-3xl p-6 sm:p-10 shadow-card border border-slate-200 space-y-6">
          <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span class="w-9 h-9 rounded-xl bg-blue-100 text-brand-blue font-extrabold text-sm flex items-center justify-center shrink-0">3</span>
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">Data Deleted vs. Data Retained</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                In accordance with our Privacy Policy and Indian statutory laws, here is how your data is handled upon deletion:
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div class="p-5 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-2.5">
              <strong class="text-xs font-extrabold uppercase tracking-wider text-rose-700 block">
                Deleted Permanently (Within 30 Days)
              </strong>
              <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                <li>User profile, display name, and account ID</li>
                <li>Registered mobile phone number and email address</li>
                <li>Saved physical shipping and billing addresses</li>
                <li>Custom design studio drafts, uploaded logos, artwork, and vector files</li>
                <li>Cart items, wishlist data, and product search history</li>
                <li>Authentication sessions and Firebase Cloud Messaging (FCM) push tokens</li>
              </ul>
            </div>

            <div class="p-5 rounded-2xl bg-slate-100/80 border border-slate-200 space-y-2.5">
              <strong class="text-xs font-extrabold uppercase tracking-wider text-slate-800 block">
                Retained Only for Legal &amp; Tax Compliance
              </strong>
              <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                <li>Historical order invoices and GST billing records</li>
                <li>Payment transaction reference IDs processed via PhonePe</li>
              </ul>
              <p class="text-xs text-slate-600 leading-relaxed pt-1">
                Retained strictly as required by Indian tax, GST, accounting, and audit laws. Card, UPI, and banking credentials are processed directly by PhonePe and are never stored on our servers.
              </p>
            </div>
          </div>

          <div class="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 text-xs text-slate-600">
            <span>Review full data handling practices in our Privacy Policy.</span>
            <a routerLink="/brand/privacy-policy" class="font-bold text-brand-orange hover:underline">
              Read Privacy Policy &mdash; Brand Peoples &rarr;
            </a>
          </div>
        </article>

        <!-- 4. Developer & Support Contact -->
        <article class="bg-brand-navy text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 space-y-5">
          <h2 class="text-xl font-extrabold text-white">Need Help With Account Deletion?</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Developer / Business</span>
              <strong class="text-white text-xs sm:text-sm">Brand Peoples (forbrandpeoples Team)</strong>
            </div>
            <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Email</span>
              <a href="mailto:hello@brandpeoples.com" class="text-amber-400 hover:underline font-bold text-xs sm:text-sm break-all">hello&#64;brandpeoples.com</a>
            </div>
            <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Phone / WhatsApp</span>
              <a href="tel:+919629986444" class="text-emerald-400 hover:underline font-bold text-xs sm:text-sm">+91 96299 86444</a>
            </div>
            <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Location</span>
              <span class="text-slate-200 text-xs sm:text-sm">Tiruppur &amp; Coimbatore, TN, India</span>
            </div>
          </div>
        </article>

      </div>
    </section>
  `
})
export class BrandAccountDeletionComponent {
  formData = {
    name: '',
    phone: '',
    email: '',
    reason: ''
  };

  confirmationMessage = signal('');

  private buildRequestBody(): string {
    return [
      'Hello Brand Peoples Team,',
      '',
      'Please permanently delete my Brand Peoples account (com.bp.brandpeoples_mobile) and associated personal data within 30 days.',
      '',
      `Name: ${this.formData.name || 'Not provided'}`,
      `Registered Phone / WhatsApp: ${this.formData.phone || 'Not provided'}`,
      `Registered Email: ${this.formData.email || 'Not provided'}`,
      `Reason: ${this.formData.reason || 'Account deletion request'}`
    ].join('\n');
  }

  onEmailRequest(event: Event): void {
    event.preventDefault();
    if (!this.formData.name.trim() || !this.formData.phone.trim()) {
      this.confirmationMessage.set('Please enter your registered name and phone number first.');
      return;
    }

    const subject = encodeURIComponent('Account Deletion Request — Brand Peoples');
    const body = encodeURIComponent(this.buildRequestBody());
    if (typeof window !== 'undefined') {
      window.location.href = `mailto:hello@brandpeoples.com?subject=${subject}&body=${body}`;
    }
    this.confirmationMessage.set(
      'Your email client has been opened to send your deletion request to hello@brandpeoples.com. Requests are processed within 30 days.'
    );
  }

  onWhatsAppRequest(): void {
    const text = encodeURIComponent(this.buildRequestBody());
    if (typeof window !== 'undefined') {
      window.open(`https://wa.me/919629986444?text=${text}`, '_blank', 'noopener,noreferrer');
    }
    this.confirmationMessage.set(
      'WhatsApp has been opened with your pre-filled deletion request to +91 96299 86444. Requests are processed within 30 days.'
    );
  }
}
