import { ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import MainNav from "@/components/MainNav";
import MainFooter from "@/components/MainFooter";

type LegalPageProps = {
  title: string;
  summary: string;
  children: ReactNode;
};

const LegalPage = ({ title, summary, children }: LegalPageProps) => {
  useEffect(() => {
    document.title = `${title} | Pata`;
    return () => {
      document.title = "Pata - Smart Payment Solutions";
    };
  }, [title]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <MainNav />
      <main className="px-5 md:px-20 py-12 md:py-20">
        <article className="max-w-4xl mx-auto">
          <p className="text-sm font-medium text-primary mb-3">Pata legal</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">{title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">{summary}</p>
          <p className="text-sm text-muted-foreground mt-5">Last updated: 11 December 2026</p>
          <div className="mt-12 space-y-10">{children}</div>
          <div className="mt-12 pt-8 border-t border-border text-sm text-muted-foreground">
            Questions about this page? Email <a className="text-primary hover:underline" href="mailto:info@pata.co.bw">info@pata.co.bw</a>.
          </div>
        </article>
      </main>
      <MainFooter />
    </div>
  );
};

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="scroll-mt-24">
    <h2 className="text-2xl font-semibold mb-4">{title}</h2>
    <div className="space-y-4 text-muted-foreground leading-relaxed">{children}</div>
  </section>
);

const Contact = () => (
  <p>
    Pata Technologies (Pty) Ltd, Botswana. Email: <a className="text-primary hover:underline" href="mailto:info@pata.co.bw">info@pata.co.bw</a>.
  </p>
);

export const PrivacyPolicy = () => (
  <LegalPage
    title="Privacy Policy"
    summary="This policy explains what information Pata collects, why we use it and the choices available when you use our website, Pata POS, Pata Mobile and related business services."
  >
    <Section title="1. Who we are and what this covers">
      <p>Pata Technologies (Pty) Ltd (“Pata”, “we”, “us” or “our”) provides payment, point-of-sale, business-management and related software services. This policy applies when you visit our website, create an account, use our apps, make or accept a payment, apply for a service, or contact support.</p>
      <p>A merchant using Pata may also collect information about its own customers. The merchant is responsible for explaining and managing that collection; this policy describes Pata’s own handling of information.</p>
    </Section>

    <Section title="2. Information we collect">
      <ul className="list-disc pl-6 space-y-2">
        <li><strong className="text-foreground">Account and business details:</strong> your name, business name, email address, phone number, preferences, staff roles and account settings.</li>
        <li><strong className="text-foreground">Identity and verification details:</strong> information and documents needed for identity or business checks, such as an Omang or passport image and a live selfie.</li>
        <li><strong className="text-foreground">Business and transaction records:</strong> products, sales, invoices, payment links, payouts, wallet activity, customer records, connected devices and service applications.</li>
        <li><strong className="text-foreground">Payment details:</strong> the payment method, amount, status and related references. Full card or mobile-wallet credentials may be handled by the relevant payment provider rather than stored by Pata.</li>
        <li><strong className="text-foreground">Support and communications:</strong> messages you send through chat or support, requests you submit and our responses.</li>
        <li><strong className="text-foreground">Device and usage information:</strong> browser, operating system, device type, pages visited, approximate country, referral source, page performance and errors.</li>
      </ul>
    </Section>

    <Section title="3. How we use information">
      <p>We use information to create and secure accounts; verify identity and business eligibility; process and record payments, payouts and service requests; provide invoices, reports and customer records; respond to support requests; prevent fraud and misuse; meet legal obligations; and maintain and improve our services.</p>
      <p>Where a loan or another reviewed product is requested, we use the submitted information to assess and manage that request. Submitting an application does not guarantee approval or funding.</p>
    </Section>

    <Section title="4. When information is shared">
      <p>We do not sell your personal information. We may share only what is needed with service providers that help us operate, including hosting, authentication, database, file storage, communications, identity verification, artificial-intelligence processing and payment or money-transfer providers. Information may also be shared when required by law, to protect users and the platform, or as part of a business reorganisation subject to appropriate safeguards.</p>
      <p>If you choose Google or Apple sign-in, that provider processes information under its own privacy terms. If you choose a payment, mobile-money or transfer service, the relevant provider receives the information needed to perform that service. Our AI support and automated verification features send the submitted conversation or verification material to our AI processing provider for the requested response or check.</p>
      <p>Some providers may process information outside Botswana. We rely on their contractual and technical safeguards where applicable.</p>
    </Section>

    <Section title="5. Lovable visitor analytics">
      <p>Lovable’s analytics uses no cookies, stores nothing on the visitor’s device, doesn’t keep IP addresses and doesn’t identify visitors. Lovable collects this data for us. <a className="text-primary hover:underline" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable’s privacy policy</a> explains how it handles it.</p>
      <p>It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and which buttons and links they click. Detailed data is kept for 90 days and daily summaries for a year.</p>
      <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn’t identify you.</p>
    </Section>

    <Section title="6. Storage, retention and security">
      <p>We keep information for as long as needed to provide the service, maintain accurate business and financial records, resolve disputes, enforce agreements and meet legal requirements. Retention periods differ by record type. Information that is no longer required is deleted, anonymised or securely archived where deletion is not immediately possible.</p>
      <p>We use access controls, authentication and other safeguards designed to protect information. No online service can promise absolute security. You must protect your password, PINs and devices and tell us promptly if you suspect unauthorised access.</p>
      <p>Pata also uses browser storage for sign-in sessions, preferences and offline operation. Our <Link className="text-primary hover:underline" to="/cookies">Cookie Policy</Link> explains this.</p>
    </Section>

    <Section title="7. Your choices and rights">
      <p>Depending on the laws that apply to you, you may ask to access, correct or delete personal information, object to or restrict certain processing, or withdraw consent where processing relies on consent. Some records must be retained for legal, security or accounting reasons.</p>
      <p>You can update some details in your account settings. To make another privacy request, contact us using the details below. We may need to verify your identity before acting on it.</p>
    </Section>

    <Section title="8. Changes and contact">
      <p>We may update this policy when our services or legal obligations change. The latest version will be posted here with its revision date. Material changes may also be communicated through the service where appropriate.</p>
      <Contact />
    </Section>
  </LegalPage>
);

export const TermsOfService = () => (
  <LegalPage
    title="Terms of Service"
    summary="These terms govern access to Pata’s website, applications, payment tools and business services. By creating an account or using the service, you agree to them."
  >
    <Section title="1. The service">
      <p>Pata provides software and tools that may include point-of-sale records, product and customer management, invoices, reports, payment links, payment acceptance, wallet functions, payouts, business funding applications and related services. Features and availability can vary by account, device, provider and verification status.</p>
      <p>Some services are supplied with or through third parties. Their own terms, eligibility checks, fees and processing times may also apply.</p>
    </Section>

    <Section title="2. Accounts and eligibility">
      <p>You must be legally able to enter into an agreement and use Pata only for a legitimate business or other permitted purpose. You must provide accurate information, complete required identity or business checks, keep your details current and protect your login credentials, PINs and devices.</p>
      <p>You are responsible for activity performed through your account and for ensuring that staff members have only the access they need. Notify us promptly of suspected unauthorised use.</p>
    </Section>

    <Section title="3. Acceptable use">
      <p>You must not use Pata for unlawful, fraudulent, deceptive or harmful activity; to sell prohibited goods or services; to violate another person’s rights; to interfere with the platform; to bypass security or access controls; or to submit false identity, transaction or application information.</p>
      <p>You are responsible for your business records, tax obligations, customer disclosures, refunds and compliance with the laws and licences that apply to your business.</p>
    </Section>

    <Section title="4. Payments, wallet and payouts">
      <p>Payment and transfer services depend on third-party networks and providers. A payment may be pending, reversed, rejected, delayed or subject to additional checks. You must check transaction details before confirming and must not treat an unconfirmed attempt as completed.</p>
      <p>Wallet balances and available funds are based on recorded transactions and applicable adjustments. Fees, minimums, limits and processing times are shown in the service where applicable. You must provide valid destination details; an incorrect destination may cause delay or loss that cannot always be reversed.</p>
      <p>Refunds, disputes and chargebacks may be handled under the relevant payment method’s rules. Pata may investigate suspicious activity and place a reasonable hold or restriction where needed for security, legal or provider requirements.</p>
    </Section>

    <Section title="5. Pata Capital and other applications">
      <p>Submitting a loan, funding or other service application is a request for review, not a promise of approval or disbursement. Any approved product will have its own amount, pricing, repayment and contractual terms, which must be accepted before funds are provided.</p>
    </Section>

    <Section title="6. Fees and changes">
      <p>Applicable prices and fees are presented on the relevant pricing, checkout or confirmation screen. Unless clearly stated otherwise, a demonstration, estimate or application summary is not a final charge or offer. We will provide notice of material changes to paid terms where required.</p>
    </Section>

    <Section title="7. Availability and offline features">
      <p>We aim to keep Pata reliable, but uninterrupted or error-free operation is not guaranteed. Maintenance, connectivity, providers and events outside our control can affect availability. Offline records and queued actions must synchronise successfully before they can be treated as confirmed server records.</p>
      <p>We may add, change or discontinue features. Where a change materially affects an active paid service, we will handle it in line with the applicable agreement and law.</p>
    </Section>

    <Section title="8. Intellectual property">
      <p>Pata’s software, branding, design and content belong to Pata or its licensors and are protected by applicable laws. We give you a limited, non-exclusive, non-transferable right to use the service under these terms. You retain ownership of your business content and give us permission to process it only as needed to provide, secure and improve the service.</p>
    </Section>

    <Section title="9. Disclaimers and liability">
      <p>To the extent permitted by law, the service is provided on an “as available” basis. Pata does not guarantee uninterrupted third-party networks, business profits, funding approval or error-free operation.</p>
      <p>Nothing in these terms excludes liability that cannot lawfully be excluded. Subject to that, Pata is not liable for indirect or consequential losses, lost profits or loss caused by inaccurate information or instructions supplied by a user. Any liability limit in a specific paid agreement applies to that service.</p>
    </Section>

    <Section title="10. Suspension and termination">
      <p>You may stop using the service and request account closure subject to outstanding obligations and required record retention. We may restrict or suspend access for material breaches, unlawful use, fraud or security risks, or where required by law or a provider. Where practical, we will explain the restriction and provide a way to appeal.</p>
    </Section>

    <Section title="11. General terms and contact">
      <p>These terms, together with any service-specific terms you accept, form the agreement for your use of Pata. If one provision is unenforceable, the others remain effective. A delay in enforcing a right is not a waiver of that right.</p>
      <p>These terms are governed by the laws of Botswana, and the courts of Botswana have jurisdiction, subject to any mandatory consumer protections or a different governing law stated in a signed service agreement.</p>
      <p>Our <Link className="text-primary hover:underline" to="/privacy">Privacy Policy</Link> explains how we handle personal information.</p>
      <Contact />
    </Section>
  </LegalPage>
);

export const CookiePolicy = () => (
  <LegalPage
    title="Cookie Policy"
    summary="This page explains the cookies and browser storage used by Pata. Some features also rely on local storage and cached app files, which work differently from cookies."
  >
    <Section title="1. Cookies and similar storage">
      <p>Cookies are small text files a website asks your browser to store. Local storage and offline caches can also save information on your device, but are not cookies. Pata uses these technologies for essential operation, sign-in, preferences and offline functionality.</p>
    </Section>

    <Section title="2. Strictly necessary hosting cookie">
      <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
    </Section>

    <Section title="3. Pata preferences and interface cookie">
      <p>The dashboard saves whether its sidebar is open or closed in a cookie called <code className="text-foreground">sidebar:state</code>. It contains only that interface preference and lasts up to 7 days.</p>
      <p>Pata also uses local browser storage to remember choices such as light or dark theme, colour preferences, dashboard preferences and whether the mobile introduction has been seen.</p>
    </Section>

    <Section title="4. Sign-in, offline records and app files">
      <p>Authentication uses browser storage to keep your session available between visits and to allow you to sign out. Offline features may store recently viewed business data and actions waiting to synchronise on your device. The app may also cache its own files so pages load and offline features work.</p>
      <p>On a shared device, sign out and clear the site’s stored data when you finish. Do not enter sensitive business or identity information on a device you do not trust.</p>
    </Section>

    <Section title="5. Analytics does not use cookies">
      <p>Lovable’s visitor analytics on this site uses no cookies and stores nothing on your device. It does not keep IP addresses or identify visitors. It records visits, page speed, errors and clicks as described in our <Link className="text-primary hover:underline" to="/privacy">Privacy Policy</Link>. Clicks and other actions are recorded for every visitor unless the browser sends a Global Privacy Control signal; basic visit statistics are counted for every visitor.</p>
    </Section>

    <Section title="6. Third-party services">
      <p>Choosing Google or Apple sign-in takes you to that provider, which may use its own cookies under its own policies. Payment and transfer providers may do the same when you use their services. Our website also requests font files from Google Fonts.</p>
    </Section>

    <Section title="7. Managing cookies and storage">
      <p>Your browser settings can clear or block cookies and site data. Blocking essential storage may prevent sign-in, preferences, offline features or parts of the dashboard from working correctly. Clearing site data can remove locally cached records or queued actions that have not yet synchronised.</p>
      <p>We may update this page as the technologies used by Pata change. Questions can be sent to <a className="text-primary hover:underline" href="mailto:info@pata.co.bw">info@pata.co.bw</a>.</p>
    </Section>
  </LegalPage>
);
