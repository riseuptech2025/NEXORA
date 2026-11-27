import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

// ---------- Section component for consistent styling ----------
function Section({ title, children }) {
  return (
    <div className="space-y-2">
      <h3 className="text-[#00A3FF] font-bold text-sm uppercase tracking-wider border-l-2 border-[#00A3FF] pl-3">
        {title}
      </h3>
      <div className="text-sm text-gray-300 leading-relaxed space-y-2 pl-3">
        {children}
      </div>
    </div>
  );
}

export default function TermsAndConditions({ isOpen, onClose, onAccept }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-3 sm:p-4 pointer-events-none">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative w-full max-w-3xl max-h-[90vh] bg-[#061B50] border border-[#00A3FF]/30 rounded-2xl shadow-[0_20px_80px_rgba(0,0,0,0.6)] flex flex-col pointer-events-auto overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-[#031A4A]/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#00A3FF]/10 flex items-center justify-center shrink-0">
                    <ShieldCheck size={20} className="text-[#00A3FF]" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-white">
                      User Terms & Conditions
                    </h2>
                    <p className="text-[10px] sm:text-xs text-gray-400">
                      Nexora by Riseup-Tech Software Company
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="text-gray-400 hover:text-white transition p-1.5 rounded-lg hover:bg-white/5 shrink-0"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Document meta */}
              <div className="px-4 sm:px-6 pt-4 pb-2 border-b border-white/5 bg-[#0A1C4F]/30">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] text-gray-400">
                  <div>
                    <span className="block text-gray-500 uppercase tracking-wider">Document Code</span>
                    <span className="text-white font-mono">NXR-GEN-USER-001</span>
                  </div>
                  <div>
                    <span className="block text-gray-500 uppercase tracking-wider">Version</span>
                    <span className="text-white font-mono">1.0</span>
                  </div>
                  <div>
                    <span className="block text-gray-500 uppercase tracking-wider">Effective Date</span>
                    <span className="text-white">2083-08-10</span>
                  </div>
                  <div>
                    <span className="block text-gray-500 uppercase tracking-wider">Jurisdiction</span>
                    <span className="text-white">Nepal</span>
                  </div>
                </div>
              </div>

              {/* Scrollable body */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 custom-scrollbar">

                {/* 1. INTRODUCTION */}
                <Section title="1. Introduction">
                  <p>Welcome to Nexora.</p>
                  <p>
                    Nexora is a digital ecosystem owned and operated by Riseup-Tech Software Company
                    ("Company", "we", "us", or "our"). Nexora provides digital services and features
                    that may include social networking, content sharing, communication, marketplace,
                    learning, work-related services, business tools, digital utilities, and other
                    services introduced from time to time.
                  </p>
                  <p>
                    These User Terms & Conditions ("Terms") govern your access to and use of the
                    Nexora mobile applications, websites, platforms, products, and related services
                    (collectively, the "Platform").
                  </p>
                  <p>
                    By creating an account, accessing, or using Nexora, you acknowledge that you have
                    read, understood, and agreed to these Terms and the applicable policies referenced
                    herein.
                  </p>
                  <p className="text-white font-semibold">
                    If you do not agree with these Terms, you must not create an account or use the
                    Platform.
                  </p>
                </Section>

                {/* 2. DEFINITIONS */}
                <Section title="2. Definitions">
                  <p>For the purpose of these Terms:</p>
                  <ul className="space-y-2">
                    <li><strong className="text-white">User:</strong> Any person who accesses or uses Nexora.</li>
                    <li><strong className="text-white">Account:</strong> A registered user profile created on Nexora.</li>
                    <li><strong className="text-white">Content:</strong> Any text, image, video, audio, comment, review, message, file, or other material submitted or shared through Nexora.</li>
                    <li><strong className="text-white">Marketplace:</strong> The Nexora service through which eligible sellers may list products and buyers may purchase them.</li>
                    <li><strong className="text-white">Seller:</strong> A person or legally eligible business authorized to offer products through the Marketplace.</li>
                    <li><strong className="text-white">Buyer:</strong> A user who purchases or attempts to purchase products through the Marketplace.</li>
                    <li><strong className="text-white">Digital Credits / Coins:</strong> Digital units or credits that may be purchased or earned and used for eligible Nexora features, subject to the applicable policy.</li>
                    <li><strong className="text-white">Third-Party Services:</strong> External payment providers, courier companies, cloud services, authentication providers, or other independent service providers integrated with Nexora.</li>
                    <li><strong className="text-white">Policies:</strong> Additional rules, notices, and agreements published by the Company for specific Nexora services.</li>
                  </ul>
                </Section>

                {/* 3. ELIGIBILITY */}
                <Section title="3. Eligibility and Age Requirements">
                  <p><strong className="text-white">3.1.</strong> You must provide accurate information and have the legal capacity to agree to these Terms.</p>
                  <p><strong className="text-white">3.2.</strong> Users must be at least 18 years old to independently create and operate an account where legally required.</p>
                  <p><strong className="text-white">3.3.</strong> Users below 18 may use Nexora only where permitted by applicable law and with the verifiable consent and supervision of a parent or legal guardian.</p>
                  <p><strong className="text-white">3.4.</strong> Certain services, including Marketplace selling, commercial transactions, paid services, and other restricted features, may have additional age, identity, business registration, or legal eligibility requirements.</p>
                  <p><strong className="text-white">3.5.</strong> The Company may restrict or refuse access to a feature where the user does not meet its eligibility requirements.</p>
                </Section>

                {/* 4. ACCOUNT REGISTRATION */}
                <Section title="4. Account Registration">
                  <p><strong className="text-white">4.1.</strong> Users must provide accurate, current, and complete information during registration.</p>
                  <p><strong className="text-white">4.2.</strong> Users may be required to provide their name, username, email address, phone number, password, date of birth, or other information necessary for account creation and verification.</p>
                  <p><strong className="text-white">4.3.</strong> You must not:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Create an account using another person's identity without authorization.</li>
                    <li>Use misleading, impersonating, or fraudulent information.</li>
                    <li>Register multiple accounts to manipulate platform features, referrals, rewards, or promotions.</li>
                    <li>Use usernames that violate another person's rights or impersonate an individual, organization, or brand.</li>
                    <li>Create an account for unlawful or abusive purposes.</li>
                  </ul>
                  <p><strong className="text-white">4.4.</strong> The Company may require email verification, phone verification, identity verification, or additional security checks.</p>
                  <p><strong className="text-white">4.5.</strong> The Company may reject, suspend, or request correction of registration information that appears false, incomplete, suspicious, or unlawful.</p>
                </Section>

                {/* 5. ACCOUNT SECURITY */}
                <Section title="5. Account Security and Responsibility">
                  <p><strong className="text-white">5.1.</strong> You are responsible for maintaining the confidentiality of your password, authentication codes, and account credentials.</p>
                  <p><strong className="text-white">5.2.</strong> You must not share, sell, rent, transfer, or commercially exploit your account without written authorization from the Company.</p>
                  <p><strong className="text-white">5.3.</strong> You must immediately notify Nexora if you suspect unauthorized access, account compromise, or misuse.</p>
                  <p><strong className="text-white">5.4.</strong> The Company may introduce security measures such as OTP verification, device verification, session management, or multi-factor authentication.</p>
                  <p><strong className="text-white">5.5.</strong> The Company will not be responsible for losses caused by a user's failure to protect their credentials, except where liability arises from the Company's own legal obligations, negligence, or misconduct.</p>
                </Section>

                {/* 6. USER CONDUCT */}
                <Section title="6. User Conduct">
                  <p>You agree to use Nexora lawfully, responsibly, and respectfully. You must not:</p>
                  <ul className="space-y-1.5 pl-1">
                    <li><strong className="text-white">a.</strong> Violate any applicable law or regulation.</li>
                    <li><strong className="text-white">b.</strong> Harass, threaten, bully, intimidate, stalk, or abuse another user.</li>
                    <li><strong className="text-white">c.</strong> Publish hateful, discriminatory, violent, sexually exploitative, or otherwise prohibited material.</li>
                    <li><strong className="text-white">d.</strong> Promote terrorism, violence, exploitation, human trafficking, or criminal activities.</li>
                    <li><strong className="text-white">e.</strong> Publish false, deceptive, fraudulent, or intentionally misleading information.</li>
                    <li><strong className="text-white">f.</strong> Impersonate another person, organization, public authority, or business.</li>
                    <li><strong className="text-white">g.</strong> Upload malware, viruses, malicious code, or harmful files.</li>
                    <li><strong className="text-white">h.</strong> Attempt unauthorized access to Nexora accounts, systems, databases, APIs, or infrastructure.</li>
                    <li><strong className="text-white">i.</strong> Scrape, copy, collect, or harvest user information without authorization.</li>
                    <li><strong className="text-white">j.</strong> Manipulate engagement, followers, reactions, reviews, ratings, referrals, or rewards through fake accounts, bots, or automated methods.</li>
                    <li><strong className="text-white">k.</strong> Use Nexora to distribute spam, phishing links, scams, or unauthorized advertisements.</li>
                    <li><strong className="text-white">l.</strong> Interfere with the normal operation, security, or availability of the Platform.</li>
                    <li><strong className="text-white">m.</strong> Encourage or assist another person in violating these Terms.</li>
                  </ul>
                </Section>

                {/* 7. USER-GENERATED CONTENT */}
                <Section title="7. Social Networking and User-Generated Content">
                  <p><strong className="text-white">7.1.</strong> Nexora may allow users to publish posts, stories, photos, videos, comments, reactions, reviews, and other content.</p>
                  <p><strong className="text-white">7.2.</strong> You retain ownership of content that you lawfully own and upload to Nexora.</p>
                  <p><strong className="text-white">7.3.</strong> By submitting content, you grant the Company a non-exclusive, worldwide, royalty-free license to host, store, reproduce, display, distribute, and technically process that content only as reasonably necessary to operate, maintain, secure, promote, and improve Nexora and its services.</p>
                  <p><strong className="text-white">7.4.</strong> This license is subject to your privacy settings, applicable law, and any additional service-specific agreement. It does not transfer ownership of your content to the Company.</p>
                  <p><strong className="text-white">7.5.</strong> You represent that:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>You own the content or have the necessary rights and permissions to upload it.</li>
                    <li>Your content does not infringe intellectual property, privacy, publicity, or other legal rights.</li>
                    <li>Your content complies with these Terms and applicable law.</li>
                  </ul>
                  <p><strong className="text-white">7.6.</strong> You must not publish another person's private information, images, recordings, or personal data without a lawful basis or required permission.</p>
                  <p><strong className="text-white">7.7.</strong> Users may report content or accounts that appear to violate these Terms.</p>
                  <p><strong className="text-white">7.8.</strong> The Company may review, restrict, remove, or disable access to content where reasonably necessary to enforce these Terms, protect users, comply with law, or respond to a valid complaint.</p>
                  <p><strong className="text-white">7.9.</strong> The Company does not guarantee that all user-generated content is accurate, authentic, safe, or endorsed by Nexora.</p>
                </Section>

                {/* 8. MESSAGING */}
                <Section title="8. Messaging and Communication">
                  <p><strong className="text-white">8.1.</strong> Nexora may provide direct messages, group communication, comments, or other communication tools.</p>
                  <p><strong className="text-white">8.2.</strong> Users must not use these services for harassment, threats, fraud, spam, unauthorized solicitation, or unlawful communication.</p>
                  <p><strong className="text-white">8.3.</strong> You must respect the privacy and communication preferences of other users.</p>
                  <p><strong className="text-white">8.4.</strong> The Company may investigate reported abuse or security incidents in accordance with applicable law and its Privacy Policy.</p>
                  <p><strong className="text-white">8.5.</strong> Users should exercise caution before sharing sensitive information, passwords, financial details, or confidential documents through messages.</p>
                </Section>

                {/* 9. MARKETPLACE */}
                <Section title="9. Nexora Marketplace">
                  <p><strong className="text-white">9.1.</strong> Nexora Marketplace may allow eligible sellers to list products and buyers to place orders.</p>
                  <p><strong className="text-white">9.2.</strong> Marketplace transactions are subject to the separate Nexora Marketplace Buyer Terms, Seller Terms & Conditions, Return and Refund Policy, Delivery Policy, and other applicable policies.</p>
                  <p><strong className="text-white">9.3.</strong> Buyers must provide accurate delivery details and review product descriptions, prices, delivery charges, and applicable conditions before placing an order.</p>
                  <p><strong className="text-white">9.4.</strong> Sellers are responsible for the accuracy of their product listings, lawful sale of products, product quality, and seller-side obligations under their agreement and applicable law.</p>
                  <p><strong className="text-white">9.5.</strong> The Company may facilitate order processing, payment integration, customer support, and coordination with third-party delivery providers.</p>
                  <p><strong className="text-white">9.6.</strong> Delivery times may vary depending on location, seller processing, courier availability, weather, public emergencies, and other circumstances.</p>
                  <p><strong className="text-white">9.7.</strong> Product availability, pricing, delivery charges, and estimated delivery dates must be reviewed before order confirmation.</p>
                  <p><strong className="text-white">9.8.</strong> The Company will provide applicable cancellation, return, exchange, and refund rights in accordance with the published Marketplace policies and applicable law.</p>
                  <p><strong className="text-white">9.9.</strong> Nothing in these Terms removes any statutory rights available to buyers or consumers under Nepalese law.</p>
                </Section>

                {/* 10. PAYMENTS */}
                <Section title="10. Payments, Digital Credits, and Riseup-Pay">
                  <p><strong className="text-white">10.1.</strong> Nexora may integrate third-party payment providers to process eligible transactions.</p>
                  <p><strong className="text-white">10.2.</strong> Payments must be made through payment methods officially displayed or authorized by Nexora.</p>
                  <p><strong className="text-white">10.3.</strong> Nexora may introduce Riseup-Pay as an in-platform payment or digital-credit interface.</p>
                  <p><strong className="text-white">10.4.</strong> Where Nexora offers digital credits or coins:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Their purchase price and applicable conversion rate will be disclosed before purchase.</li>
                    <li>They may be used only for features and services expressly supported by Nexora.</li>
                    <li>They must not be used for fraud, manipulation, or unauthorized commercial activity.</li>
                    <li>Their transferability, expiry, refundability, and redemption conditions will be governed by a separate Digital Credits Policy.</li>
                    <li>They do not automatically represent a bank deposit, legal tender, or a claim to cash.</li>
                  </ul>
                  <p><strong className="text-white">10.5.</strong> Unless expressly stated in a separate policy and permitted by law, digital credits are not redeemable for cash and cannot be withdrawn to a bank account.</p>
                  <p><strong className="text-white">10.6.</strong> Payment processing may be performed by independent payment providers. Their applicable terms and security requirements may also apply.</p>
                  <p><strong className="text-white">10.7.</strong> The Company will handle payment complaints, failed transactions, and eligible refunds according to applicable law and the relevant payment policy.</p>
                  <p><strong className="text-white">10.8.</strong> No additional charge will be imposed after an order or transaction is confirmed unless permitted by law and properly disclosed and accepted.</p>
                </Section>

                {/* 11. REFERRALS */}
                <Section title="11. Referrals, Rewards, Gifts, and Promotions">
                  <p><strong className="text-white">11.1.</strong> Nexora may introduce referral programs, promotional rewards, gifts, bonuses, or other incentive systems.</p>
                  <p><strong className="text-white">11.2.</strong> Each program may have separate eligibility rules, reward amounts, expiry dates, and usage conditions.</p>
                  <p><strong className="text-white">11.3.</strong> A referral reward will be credited only when the specified qualifying conditions are satisfied.</p>
                  <p><strong className="text-white">11.4.</strong> Users must not manipulate referral systems using fake accounts, self-referrals, automated registrations, or misleading activities.</p>
                  <p><strong className="text-white">11.5.</strong> The Company may withhold, reverse, or cancel rewards obtained through fraud, technical manipulation, or violation of program rules, subject to applicable law.</p>
                  <p><strong className="text-white">11.6.</strong> Promotional benefits may be changed or discontinued prospectively, subject to previously confirmed rights and applicable law.</p>
                </Section>

                {/* 12. OTHER SERVICES */}
                <Section title="12. Work, Learn, Business, and Other Services">
                  <p><strong className="text-white">12.1.</strong> Nexora may offer job listings, professional profiles, educational content, courses, business tools, productivity services, and other digital features.</p>
                  <p><strong className="text-white">12.2.</strong> Users must provide truthful information when applying for jobs, publishing courses, offering services, or using professional features.</p>
                  <p><strong className="text-white">12.3.</strong> Nexora does not guarantee employment, admission, academic results, business success, income, or professional opportunities.</p>
                  <p><strong className="text-white">12.4.</strong> Users must independently verify the authenticity and suitability of third-party job offers, courses, services, and business opportunities.</p>
                  <p><strong className="text-white">12.5.</strong> Paid courses, subscriptions, professional services, and other commercial offerings may have additional terms.</p>
                </Section>

                {/* 13. IP */}
                <Section title="13. Intellectual Property">
                  <p><strong className="text-white">13.1.</strong> Nexora's name, logo, branding, software, interface, design, source code, graphics, and platform materials are owned by or licensed to Riseup-Tech Software Company, unless otherwise stated.</p>
                  <p><strong className="text-white">13.2.</strong> Users may not copy, reproduce, modify, distribute, reverse engineer, sell, or commercially exploit Nexora's intellectual property without written permission, except where permitted by law.</p>
                  <p><strong className="text-white">13.3.</strong> Users must not use the Nexora or Riseup-Tech name, logo, or brand in a manner that suggests an unauthorized partnership, endorsement, or official representation.</p>
                  <p><strong className="text-white">13.4.</strong> Users retain rights to their own lawful content, subject to the limited license granted under these Terms.</p>
                </Section>

                {/* 14. PRIVACY */}
                <Section title="14. Privacy and Personal Information">
                  <p><strong className="text-white">14.1.</strong> The Company may collect and process information necessary to register users, provide services, secure accounts, process transactions, prevent fraud, and comply with legal obligations.</p>
                  <p><strong className="text-white">14.2.</strong> Personal information will be handled in accordance with the Nexora Privacy Policy and applicable Nepalese law.</p>
                  <p><strong className="text-white">14.3.</strong> The Company will not sell personal information in a manner prohibited by applicable law.</p>
                  <p><strong className="text-white">14.4.</strong> Information may be shared with service providers, payment processors, delivery partners, or relevant authorities where necessary for service delivery, legal compliance, security, or other lawful purposes.</p>
                  <p><strong className="text-white">14.5.</strong> Users may request access to, correction of, or deletion of their personal information, subject to applicable law and legitimate record-retention requirements.</p>
                  <p><strong className="text-white">14.6.</strong> Certain transaction, tax, security, or legal records may need to be retained even after account closure.</p>
                  <p><strong className="text-white">14.7.</strong> The separate Privacy Policy explains data categories, purposes, retention, sharing, security, and user rights in greater detail.</p>
                </Section>

                {/* 15. THIRD-PARTY */}
                <Section title="15. Third-Party Services and Links">
                  <p><strong className="text-white">15.1.</strong> Nexora may integrate or link to third-party services, websites, payment gateways, courier providers, cloud infrastructure, or other external services.</p>
                  <p><strong className="text-white">15.2.</strong> Third-party services may operate under their own terms and privacy policies.</p>
                  <p><strong className="text-white">15.3.</strong> The Company does not control every external service and is not responsible for its independent content, availability, or practices.</p>
                  <p><strong className="text-white">15.4.</strong> This clause does not exclude any responsibility that the Company has under applicable law or for its own acts or omissions.</p>
                </Section>

                {/* 16. AVAILABILITY */}
                <Section title="16. Platform Availability and Changes">
                  <p><strong className="text-white">16.1.</strong> The Company will make reasonable efforts to keep Nexora available and functional.</p>
                  <p><strong className="text-white">16.2.</strong> The Company may perform maintenance, updates, security improvements, or technical changes.</p>
                  <p><strong className="text-white">16.3.</strong> Certain features may be temporarily unavailable due to maintenance, technical failures, cyber incidents, network interruptions, or events beyond reasonable control.</p>
                  <p><strong className="text-white">16.4.</strong> The Company may introduce, modify, suspend, or discontinue features for legitimate operational, security, legal, or business reasons.</p>
                  <p><strong className="text-white">16.5.</strong> Where a change materially affects users' rights or paid services, the Company will provide notice where reasonably practicable and as required by law.</p>
                </Section>

                {/* 17. MODERATION */}
                <Section title="17. Moderation, Reporting, and Enforcement">
                  <p><strong className="text-white">17.1.</strong> Users may report accounts, content, messages, products, or activities that violate these Terms.</p>
                  <p><strong className="text-white">17.2.</strong> The Company may review reports and take proportionate action, including:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Issuing warnings.</li>
                    <li>Removing or restricting content.</li>
                    <li>Limiting specific features.</li>
                    <li>Temporarily suspending accounts.</li>
                    <li>Permanently disabling accounts.</li>
                    <li>Restricting transactions or rewards.</li>
                    <li>Reporting unlawful activity to competent authorities where legally required or justified.</li>
                  </ul>
                  <p><strong className="text-white">17.3.</strong> Enforcement decisions may consider the seriousness, frequency, impact, and context of the violation.</p>
                  <p><strong className="text-white">17.4.</strong> Where appropriate, users may be given an opportunity to appeal or request a review of an enforcement decision.</p>
                  <p><strong className="text-white">17.5.</strong> The Company may preserve relevant records where necessary for security, investigation, dispute resolution, or legal compliance.</p>
                </Section>

                {/* 18. TERMINATION */}
                <Section title="18. Account Suspension and Termination">
                  <p><strong className="text-white">18.1.</strong> Users may stop using Nexora and request account closure through the available account settings or support channels.</p>
                  <p><strong className="text-white">18.2.</strong> The Company may suspend or terminate an account where:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>The user materially violates these Terms.</li>
                    <li>The account is involved in fraud, abuse, or unlawful activity.</li>
                    <li>The user provides false or misleading registration information.</li>
                    <li>Continued access creates a material security or legal risk.</li>
                    <li>Suspension is required by a competent authority or applicable law.</li>
                  </ul>
                  <p><strong className="text-white">18.3.</strong> Where reasonably possible, the Company will provide notice and an explanation, except where doing so is prohibited or may compromise an investigation or security measure.</p>
                  <p><strong className="text-white">18.4.</strong> Account closure does not automatically cancel outstanding lawful payment obligations, confirmed orders, disputes, or statutory record-retention requirements.</p>
                  <p><strong className="text-white">18.5.</strong> Users should review applicable balances, orders, subscriptions, and digital-credit conditions before requesting account closure.</p>
                </Section>

                {/* 19. DISCLAIMERS */}
                <Section title="19. Disclaimers">
                  <p><strong className="text-white">19.1.</strong> Nexora is provided subject to applicable law and the service commitments expressly stated by the Company.</p>
                  <p><strong className="text-white">19.2.</strong> The Company does not guarantee uninterrupted, error-free, or universally compatible operation of the Platform.</p>
                  <p><strong className="text-white">19.3.</strong> The Company does not endorse every opinion, post, listing, review, or communication published by users.</p>
                  <p><strong className="text-white">19.4.</strong> Users are responsible for evaluating user-generated information and third-party offers before relying on them.</p>
                  <p><strong className="text-white">19.5.</strong> Nothing in this section excludes consumer rights, statutory warranties, or responsibilities that cannot lawfully be excluded.</p>
                </Section>

                {/* 20. LIABILITY */}
                <Section title="20. Limitation of Liability">
                  <p><strong className="text-white">20.1.</strong> To the extent permitted by applicable law, the Company will not be liable for indirect or consequential losses arising solely from circumstances beyond its reasonable control.</p>
                  <p><strong className="text-white">20.2.</strong> The Company remains responsible for its own obligations, representations, negligence, misconduct, and statutory duties.</p>
                  <p><strong className="text-white">20.3.</strong> Nothing in these Terms limits liability where such limitation is prohibited by applicable law, including mandatory consumer protection rights.</p>
                </Section>

                {/* 21. INDEMNIFICATION */}
                <Section title="21. Indemnification">
                  <p>
                    To the extent permitted by law, users may be responsible for losses, claims, or
                    reasonable costs directly arising from their unlawful conduct, infringement of
                    third-party rights, fraud, or material breach of these Terms.
                  </p>
                  <p>
                    This clause does not remove any legal responsibility of the Company or create
                    liability for a user where the law does not permit it.
                  </p>
                </Section>

                {/* 22. DISPUTES */}
                <Section title="22. Complaints and Dispute Resolution">
                  <p><strong className="text-white">22.1.</strong> Users may submit complaints through Nexora's official support or complaint-handling channels.</p>
                  <p><strong className="text-white">22.2.</strong> Complaints should include sufficient details to identify the account, transaction, content, or issue.</p>
                  <p><strong className="text-white">22.3.</strong> The Company will acknowledge, investigate, and respond to complaints within the period required by applicable law and its relevant complaint policy.</p>
                  <p><strong className="text-white">22.4.</strong> Marketplace complaints will also be handled under the applicable buyer, seller, delivery, and refund policies.</p>
                  <p><strong className="text-white">22.5.</strong> Where a dispute cannot be resolved internally, the parties may approach the competent authority, consumer protection body, or court in accordance with applicable law.</p>
                </Section>

                {/* 23. GOVERNING LAW */}
                <Section title="23. Governing Law">
                  <p>These Terms shall be governed by the laws of Nepal.</p>
                  <p>Any dispute shall be handled by the competent authorities or courts of Nepal, subject to mandatory legal rights and jurisdictional requirements.</p>
                </Section>

                {/* 24. CHANGES */}
                <Section title="24. Changes to These Terms">
                  <p><strong className="text-white">24.1.</strong> The Company may update these Terms to reflect legal, operational, security, or service changes.</p>
                  <p><strong className="text-white">24.2.</strong> The latest version will be published through Nexora or its official website.</p>
                  <p><strong className="text-white">24.3.</strong> Material changes will be communicated through reasonable means where appropriate.</p>
                  <p><strong className="text-white">24.4.</strong> Where fresh consent is legally required or the change materially alters the agreement, Nexora may require users to review and accept the revised Terms before continuing to use affected services.</p>
                  <p><strong className="text-white">24.5.</strong> The version and acceptance date associated with each user's agreement may be recorded for compliance and audit purposes.</p>
                </Section>

                {/* 25. GENERAL */}
                <Section title="25. General Provisions">
                  <p><strong className="text-white">25.1.</strong> If any provision is found invalid or unenforceable, the remaining provisions will continue to apply to the extent permitted by law.</p>
                  <p><strong className="text-white">25.2.</strong> A failure to enforce a provision does not automatically waive the Company's right to enforce it later.</p>
                  <p><strong className="text-white">25.3.</strong> These Terms, together with the applicable policies and service-specific agreements, form the agreement governing your use of Nexora.</p>
                  <p><strong className="text-white">25.4.</strong> If a service-specific agreement conflicts with these general Terms, the service-specific agreement will govern that service to the extent of the conflict, subject to applicable law.</p>
                  <p><strong className="text-white">25.5.</strong> Users may not transfer their rights or obligations under these Terms without the Company's written consent.</p>
                </Section>

                {/* 26. CONTACT */}
                <Section title="26. Official Contact and Support">
                  <div className="bg-[#0A1C4F] border border-white/10 rounded-xl p-4 space-y-2 text-sm">
                    <p><strong className="text-white">Platform:</strong> Nexora</p>
                    <p><strong className="text-white">Operator:</strong> Riseup-Tech Software Company</p>
                    <p><strong className="text-white">Website:</strong>{' '}
                      <a href="https://riseuptech.com.np" target="_blank" rel="noopener noreferrer" className="text-[#00A3FF] hover:underline">
                        https://riseuptech.com.np
                      </a>
                    </p>
                    <p><strong className="text-white">Email:</strong>{' '}
                      <a href="mailto:mail@riseuptech.com.np" className="text-[#00A3FF] hover:underline">
                        mail@riseuptech.com.np
                      </a>
                    </p>
                    <p><strong className="text-white">Phone:</strong> +977 9827399860</p>
                    <p><strong className="text-white">Address:</strong> Tilathi-Koiladi-2, Launiya, Saptari</p>
                    <p><strong className="text-white">Grievance Contact:</strong> +977 9823034888</p>
                  </div>
                </Section>

                {/* USER DECLARATION */}
                <div className="mt-8 pt-6 border-t border-[#00A3FF]/20">
                  <div className="bg-gradient-to-br from-[#00A3FF]/5 to-transparent border border-[#00A3FF]/20 rounded-xl p-4">
                    <h3 className="text-[#00A3FF] font-bold text-sm uppercase tracking-wider mb-3">
                      User Declaration and Acceptance
                    </h3>
                    <p className="text-sm text-gray-300 mb-3">
                      By selecting "I Agree" and completing registration, I confirm that:
                    </p>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li className="flex gap-2">
                        <span className="text-[#00A3FF] shrink-0">✓</span>
                        I have read and understood the Nexora User Terms & Conditions.
                      </li>
                      <li className="flex gap-2">
                        <span className="text-[#00A3FF] shrink-0">✓</span>
                        I agree to comply with these Terms and applicable Nexora policies.
                      </li>
                      <li className="flex gap-2">
                        <span className="text-[#00A3FF] shrink-0">✓</span>
                        The information I provide during registration is accurate to the best of my knowledge.
                      </li>
                      <li className="flex gap-2">
                        <span className="text-[#00A3FF] shrink-0">✓</span>
                        I understand that specific services may require additional terms and conditions.
                      </li>
                      <li className="flex gap-2">
                        <span className="text-[#00A3FF] shrink-0">✓</span>
                        I understand that my personal information will be processed in accordance with the Nexora Privacy Policy.
                      </li>
                      <li className="flex gap-2">
                        <span className="text-[#00A3FF] shrink-0">✓</span>
                        I understand that I may stop using Nexora and request account closure, subject to applicable legal and contractual obligations.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Document footer */}
                <div className="text-center pt-4 pb-2 text-xs text-gray-500 space-y-1">
                  <p>— End of Document —</p>
                  <p>Approved By: CEO and Board of Directors — Riseup-Tech Software Company</p>
                  <p className="italic">Document Status: Draft – Subject to Legal Review</p>
                </div>
              </div>

              {/* Footer */}
              <div className="p-3 sm:p-4 border-t border-white/10 bg-[#031A4A]/50 flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl border border-white/20 text-white text-sm font-semibold hover:bg-white/5 transition"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onAccept();
                    onClose();
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-[#00A3FF] text-white text-sm font-bold shadow-lg hover:opacity-90 transition"
                >
                  I Agree & Accept
                </button>
              </div>
            </motion.div>
          </div>

          {/* Custom scrollbar styling */}
          <style>{`
            .custom-scrollbar::-webkit-scrollbar { width: 6px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
            .custom-scrollbar::-webkit-scrollbar-thumb {
              background: rgba(0, 163, 255, 0.3);
              border-radius: 9999px;
            }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
              background: rgba(0, 163, 255, 0.5);
            }
          `}</style>
        </>
      )}
    </AnimatePresence>
  );
}