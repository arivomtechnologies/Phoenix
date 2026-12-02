import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CapabilitiesComponent } from './pages/capabilities/capabilities.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { QualityComponent } from './pages/quality/quality.component';
import { ContactComponent } from './pages/contact/contact.component';
import { BrandPrivacyPolicyComponent } from './pages/brand-privacy-policy/brand-privacy-policy.component';
import { BrandAccountDeletionComponent } from './pages/brand-account-deletion/brand-account-deletion.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Phoenix Labels & Printing | High-Tech Apparel Trims & DTF' },
  { path: 'capabilities', component: CapabilitiesComponent, title: 'Manufacturing Capabilities | Phoenix Labels' },
  { path: 'portfolio', component: PortfolioComponent, title: 'Production Gallery & Samples | Phoenix Labels' },
  { path: 'quality', component: QualityComponent, title: 'Quality Standards & Lab Testing | Phoenix Labels' },
  { path: 'contact-us', component: ContactComponent, title: 'Contact & Quote Request | Phoenix Labels' },
  { path: 'brand/privacy-policy', component: BrandPrivacyPolicyComponent, title: 'Privacy Policy — Brand Peoples | Phoenix Labels' },
  { path: 'brand/help/account-deletion', component: BrandAccountDeletionComponent, title: 'Account & Data Deletion — Brand Peoples | Phoenix Labels' },
  { path: 'privacy-policy', redirectTo: 'brand/privacy-policy', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
