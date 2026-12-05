import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, CheckCircle2 } from 'lucide-react';

// ================= POLICY SECTIONS =================

const sections = [
  {
    id: 'intro',
    title: '1. Introduction',
    content: [
      'Welcome to Nexora.',
      'Nexora is a digital ecosystem owned and operated by Riseup-Tech Software Company , Nepal. Nexora is designed to connect individuals, students, job seekers, companies, and event organizers through a unified digital platform.',
      'The platform provides features and services that may include: social networking and content sharing, user profiles and social interactions, educational and informational content, job and internship opportunities, company profiles and recruitment services, events creation and management, and Nexon AI for general information and educational assistance.',
      'These Terms & Conditions ("Terms") govern your access to and use of Nexora, including its website, mobile applications, and associated services. By registering, accessing, or using Nexora, you agree to comply with these Terms and the applicable policies published by Riseup-Tech Software Company ',
      'If you do not agree with these Terms, you must not create an account or continue using the platform.',
    ],
  },
  {
    id: 'definitions',
    title: '2. Definitions',
    content: [
      'For the purposes of these Terms:',
    ],
    definitions: [
      { term: 'Nexora / Platform', def: 'The digital platform and associated services operated by Riseup-Tech Software Company ' },
      { term: 'Company', def: 'Riseup-Tech Software Company , the operator of Nexora.' },
      { term: 'User', def: 'Any individual who accesses or uses Nexora.' },
      { term: 'Account', def: 'A registered user account created to access Nexora.' },
      { term: 'Content', def: 'Any text, photograph, comment, post, or other material submitted or published through the platform.' },
      { term: 'Company Account', def: "An account representing a company or organization using Nexora's business and recruitment-related features." },
      { term: 'Event Organizer', def: 'An individual, institution, company, or organization authorized to create or manage events through Nexora.' },
      { term: 'Employer', def: 'A company or organization publishing job or internship opportunities.' },
      { term: 'Policies', def: 'Additional policies, guidelines, and notices published by Nexora, including its Privacy Policy.' },
    ],
  },
  {
    id: 'eligibility',
    title: '3. Eligibility and Age Requirements',
    list: [
      '3.1. Nexora permits individuals aged 12 years and above to register, subject to applicable laws and age-related requirements.',
      '3.2. Users aged 12 to 17 are considered minor users.',
      '3.3. Users aged 18 years and above are considered adult users.',
      '3.4. Users must provide their correct date of birth during registration.',
      '3.5. Users must not misrepresent their age to bypass platform restrictions or eligibility requirements.',
      '3.6. Where parental or legal guardian consent or authorization is required by applicable law, the required consent or authorization must be obtained.',
      '3.7. Registration or acceptance of these Terms does not replace legally required parental or guardian consent.',
      '3.8. Certain features may have additional age, verification, or eligibility requirements.',
      '3.9. Nexora may restrict access to specific features where necessary to comply with applicable laws, platform safety requirements, or eligibility conditions.',
    ],
  },
  {
    id: 'registration',
    title: '4. Account Registration and Accuracy',
    list: [
      '4.1. Users must provide accurate, complete, and current information during registration.',
      '4.2. Account information may include the user\'s name, email address, date of birth, profile information, and other details required by the registration process.',
      '4.3. Users are responsible for keeping their account information accurate and updating it when necessary.',
    ],
    content: [
      '4.4. Users must not: register using another person\'s identity without authorization; create fake or misleading personal profiles; impersonate individuals, companies, institutions, or organizations; use fraudulent or intentionally inaccurate registration information; create accounts for unlawful or abusive purposes; use multiple accounts to manipulate platform activities or evade restrictions.',
      '4.5. Nexora may require additional verification where reasonably necessary to establish account authenticity, protect users, or maintain platform security.',
      '4.6. Company accounts and event organizer accounts may be subject to additional verification.',
      '4.7. Nexora reserves the right to restrict or reject accounts containing false, misleading, fraudulent, or unauthorized information.',
    ],
  },
  {
    id: 'security',
    title: '5. Account Security and Responsibilities',
    list: [
      '5.1. Users are responsible for maintaining the confidentiality of their login credentials.',
      '5.2. Users must not share, sell, rent, or transfer their accounts without written authorization from the Company.',
      '5.3. Users are responsible for activities conducted through their accounts, subject to applicable law and circumstances involving unauthorized access.',
      '5.4. Users should immediately notify Nexora if they become aware of unauthorized access, suspicious activity, or account compromise.',
      '5.5. Users must not attempt to access another person\'s account without authorization.',
      '5.6. The Company may implement reasonable security measures to protect accounts and platform operations.',
      '5.7. Users must cooperate with reasonable security and verification requirements.',
    ],
  },
  {
    id: 'acceptable',
    title: '6. Acceptable Use and Prohibited Activities',
    content: [
      'Users must use Nexora lawfully, responsibly, and respectfully. The following activities are prohibited:',
    ],
    subsections: [
      {
        title: '6.1 Harassment and Abuse',
        content: 'Harassing, threatening, bullying, stalking, or intimidating other users; publishing abusive or threatening material; engaging in targeted harassment or repeated unwanted conduct.',
      },
      {
        title: '6.2 Harmful and Illegal Content',
        content: 'Publishing content that promotes violence, exploitation, or unlawful activities; sharing child sexual abuse material or content involving the exploitation of minors; promoting human trafficking or other serious criminal activities; publishing prohibited or unlawful material.',
      },
      {
        title: '6.3 Fraud and Deception',
        content: 'Impersonating another person or organization; publishing fraudulent job or internship opportunities; misleading users through fake information or deceptive claims; conducting scams, phishing, or other fraudulent activities.',
      },
      {
        title: '6.4 Platform Abuse',
        content: 'Using bots or unauthorized automation to manipulate platform activities; creating fake accounts to manipulate followers, reactions, or engagement; attempting unauthorized access to Nexora systems or accounts; uploading malware, viruses, or harmful code; scraping or collecting user information without authorization; interfering with platform security, availability, or normal operations.',
      },
      {
        title: '6.5 Spam and Unauthorized Promotion',
        content: 'Distributing spam or misleading promotional content; publishing repetitive or irrelevant material intended to manipulate engagement; using Nexora to distribute malicious links or deceptive advertisements.',
      },
    ],
    footer: '6.6. Users must not encourage or assist others in violating these Terms.',
  },
  {
    id: 'social',
    title: '7. Social Networking and User-Generated Content',
    list: [
      '7.1. Nexora allows users to create and interact with social and informational content through its available social features.',
      '7.2. Depending on the available functionality, users may publish posts, photographs, and other supported content.',
      '7.3. Users may interact with content through features such as likes, comments, sharing, following, and blocking.',
      '7.4. Users retain ownership of content they legally own and publish through Nexora.',
      '7.5. By submitting content, users grant Riseup-Tech Software Company  a non-exclusive, worldwide, royalty-free license to host, store, reproduce, display, and technically process that content only as reasonably necessary to operate, maintain, secure, and improve Nexora.',
      '7.6. This license does not transfer ownership of user-generated content to the Company.',
    ],
    content: [
      '7.7. Users confirm that they own the content or have the necessary permission to publish it; their content does not violate another person\'s intellectual property rights; their content does not unlawfully disclose another person\'s private information; and their content complies with these Terms and applicable laws.',
      '7.8. Users must not upload copyrighted photographs, documents, educational materials, or other protected content without appropriate authorization.',
      '7.9. Publicly shared content may be viewed, copied, or shared by other users.',
      '7.10. The Company may restrict or remove content that violates these Terms, applicable law, or user safety requirements.',
      '7.11. Nexora does not guarantee the accuracy, authenticity, reliability, or quality of all user-generated content.',
    ],
  },
  {
    id: 'interactions',
    title: '8. Following, Blocking, and User Interactions',
    list: [
      '8.1. Nexora provides social interaction features that allow users to follow, unfollow, block, and unblock other accounts.',
      '8.2. Users must not misuse these features to harass, intimidate, threaten, or manipulate other users.',
      '8.3. Users should respect other individuals\' privacy and personal boundaries.',
      '8.4. Blocking another account does not necessarily remove previously published public content or information that the other user has already accessed.',
      '8.5. Nexora may take appropriate action against users who abuse social interaction features or repeatedly violate platform rules.',
    ],
  },
  {
    id: 'jobs',
    title: '9. Nexora Work: Jobs and Internships',
    list: [
      '9.1. Nexora provides job and internship-related features to connect job seekers, students, companies, and organizations.',
      '9.2. Users may discover available opportunities and submit applications through the platform\'s supported application functionality.',
      '9.3. Users are responsible for providing accurate information in their applications.',
    ],
    content: [
      '9.4. Applicants must not: submit false educational or professional qualifications; provide fraudulent resumes or supporting documents; misrepresent their experience or identity; submit applications using another person\'s information without authorization.',
      '9.5. Employers are responsible for ensuring that their job and internship listings contain accurate and lawful information.',
      '9.6. Employers must not publish fraudulent opportunities, misleading recruitment conditions, or unlawful discriminatory requirements.',
      '9.7. Application information may be made available to the relevant employer or organization for recruitment purposes, in accordance with the Privacy Policy.',
      '9.8. Nexora provides a platform for discovering and applying for opportunities. It does not guarantee employment, internship placement, selection, salary, or professional success.',
      '9.9. Users should independently verify the authenticity of employers, recruitment offers, and related communications.',
      '9.10. Any agreement between an applicant and an employer is subject to their respective arrangements and applicable laws.',
    ],
  },
  {
    id: 'company',
    title: '10. Company Accounts and Recruitment Services',
    list: [
      '10.1. Nexora may allow eligible companies and organizations to create accounts and access recruitment-related features.',
      '10.2. Companies must provide accurate organizational and contact information.',
      '10.3. Companies are responsible for the accuracy and legality of their published profiles, job listings, and internship opportunities.',
      '10.4. Companies must have the necessary authority to represent the organization they register.',
      '10.5. The Company may request supporting documents or additional verification before granting access to restricted company features.',
      '10.6. Company accounts must not be used for impersonation, recruitment fraud, misleading advertisements, or unlawful activities.',
      '10.7. Nexora may suspend or restrict company accounts that violate these Terms or create risks for users.',
      '10.8. Nexora does not guarantee the legitimacy or performance of every independently registered company beyond the verification actually performed.',
    ],
  },
  {
    id: 'events',
    title: '11. Events Management',
    list: [
      '11.1. Nexora provides event-related functionality that allows eligible individuals, institutions, companies, and organizations to create and manage events.',
      '11.2. Events may include hackathons, seminars, exhibitions, educational activities, and similar programs.',
    ],
    content: [
      '11.3. Event organizers are responsible for providing accurate event information, including: event name and description; event dates and relevant schedules; organizer details; participation requirements; registration information; and other relevant event conditions.',
      '11.4. Organizers must ensure that they have the necessary authority to create and manage the events they publish.',
      '11.5. Additional verification may be required before an account receives event organizer permissions.',
      '11.6. Organizers are responsible for the accuracy and legality of their event information and for fulfilling their stated responsibilities toward participants.',
      '11.7. Participants must provide accurate information when registering for events.',
      '11.8. Where event registration is supported, participant information may be shared with the relevant event organizer for event management purposes in accordance with the Privacy Policy.',
      '11.9. Nexora acts as a digital platform supporting event discovery, creation, and management. It does not automatically become the physical organizer, sponsor, or guarantor of every event published through the platform.',
      '11.10. Nexora does not guarantee that an independently organized event will take place as advertised.',
      '11.11. Organizers are responsible for communicating event cancellations, schedule changes, eligibility requirements, and other material updates to participants.',
      '11.12. Users must not publish fake events, misleading registration information, or fraudulent event announcements.',
    ],
  },
  {
    id: 'nexon',
    title: '12. Nexon AI',
    list: [
      '12.1. Nexon AI is an AI-powered feature available within Nexora to assist users with general information searches, educational topics, and explanations of basic questions.',
      '12.2. Users may submit questions, prompts, and related information to receive AI-generated responses.',
      '12.3. Nexon AI is provided for informational and educational assistance.',
      '12.4. AI-generated responses may contain inaccuracies, incomplete information, or outdated material.',
      '12.5. Users should independently verify important information before relying on it.',
      '12.6. Nexon AI must not be treated as a replacement for qualified professional advice, including medical, legal, financial, or other specialized advice.',
      '12.7. Users should not rely exclusively on AI-generated information when making important personal, academic, professional, or technical decisions.',
      '12.8. Users must not intentionally use Nexon AI to generate unlawful, harmful, abusive, or prohibited content.',
      '12.9. Users should not submit passwords, confidential records, identity documents, or unnecessary sensitive personal information through Nexon AI.',
      '12.10. AI requests and responses may be processed through the technical service providers used to operate Nexon AI, as described in the Privacy Policy and applicable disclosures.',
      '12.11. The Company may modify or restrict Nexon AI functionality where necessary for security, operational, or legal reasons.',
    ],
  },
  {
    id: 'ip',
    title: '13. Intellectual Property Rights',
    list: [
      '13.1. Nexora\'s name, logo, branding, software, interface, design, source code, graphics, and other platform materials are owned by or licensed to Riseup-Tech Software Company , unless otherwise stated.',
      '13.2. Users must not copy, reproduce, distribute, modify, reverse engineer, sell, or commercially exploit the Company\'s intellectual property without prior written authorization, except where permitted by applicable law.',
      '13.3. Users must not use Nexora\'s or Riseup-Tech\'s name, logo, or branding in a manner that falsely suggests an official partnership, endorsement, or representation.',
      '13.4. Users retain ownership of their own legally protected content, subject to the limited license granted under these Terms.',
      '13.5. Users must respect the intellectual property rights of other individuals, institutions, and organizations.',
      '13.6. The Company may restrict or remove content where a credible intellectual property infringement complaint is received or where removal is otherwise legally required.',
    ],
  },
  {
    id: 'privacy',
    title: '14. Privacy and Personal Information',
    list: [
      '14.1. Users\' personal information will be processed in accordance with the Nexora Privacy Policy.',
      '14.2. Users should review the Privacy Policy before registering or using Nexora.',
    ],
    content: [
      '14.3. The Privacy Policy explains: what personal information may be collected; how personal information may be used; when information may be shared; data retention and account deletion; user privacy rights; and security and third-party processing practices.',
      '14.4. Users are responsible for the personal information they voluntarily publish through public profiles, posts, comments, and other available features.',
      '14.5. The Company will handle personal information in accordance with its disclosed practices and applicable legal requirements.',
      '14.6. Users may submit privacy-related requests through the official contact email.',
    ],
  },
  {
    id: 'thirdparty',
    title: '15. Third-Party Services',
    list: [
      '15.1. Nexora may rely on external technical service providers to support its actual platform functionality.',
      '15.2. Such services may include hosting, authentication, data storage, media processing, AI processing, and other necessary technical services.',
      '15.3. External websites or services accessed through Nexora may operate under their own terms and privacy policies.',
      '15.4. Users should review the applicable terms of third-party services before providing personal information or using their services.',
      '15.5. The Company does not control every independent third-party service and cannot guarantee its availability or independent practices.',
      '15.6. Nothing in this section excludes responsibilities that the Company has under applicable law.',
    ],
  },
  {
    id: 'availability',
    title: '16. Platform Availability and Modifications',
    list: [
      '16.1. The Company will make reasonable efforts to maintain Nexora and its available features.',
      '16.2. The platform may occasionally experience interruptions due to maintenance, updates, technical failures, network problems, security incidents, or circumstances beyond reasonable control.',
      '16.3. The Company may update, modify, improve, restrict, suspend, or discontinue platform features for legitimate operational, technical, security, business, or legal reasons.',
      '16.4. The Company does not guarantee uninterrupted or error-free availability of every platform feature.',
      '16.5. Where material changes affect users\' rights or obligations, the Company will provide notice where reasonably practicable and as required by applicable law.',
      '16.6. Users may be required to update the Nexora application to continue using supported features.',
    ],
  },
  {
    id: 'enforcement',
    title: '17. Reporting, Moderation, and Enforcement',
    list: [
      '17.1. Users may report accounts, posts, comments, or other activities that appear to violate these Terms.',
      '17.2. Users should provide accurate information when submitting a report or complaint.',
      '17.3. The Company may review reported activities and take appropriate action based on the nature and seriousness of the violation.',
    ],
    content: [
      '17.4. Enforcement measures may include: issuing warnings; removing or restricting content; limiting access to specific features; restricting account functionality; temporarily suspending accounts; permanently terminating accounts; and referring matters to competent authorities where legally required or appropriate.',
      '17.5. Enforcement decisions may consider the severity, frequency, impact, and context of the reported conduct.',
      '17.6. Where appropriate, users may request a review of an enforcement decision through the available support channels.',
      '17.7. The Company may preserve relevant information where necessary for security, investigations, dispute resolution, or legal compliance.',
    ],
  },
  {
    id: 'termination',
    title: '18. Account Suspension and Termination',
    content: [
      '18.1. Users may stop using Nexora and request account deletion through the available account deletion mechanism.',
      '18.2. The Company may suspend, restrict, or terminate accounts where: these Terms are materially violated; fraudulent or abusive activities are identified; false or misleading registration information is provided; the account creates a material security risk; the account is involved in unlawful activities; or such action is required by applicable law or a competent authority.',
      '18.3. Where reasonably possible, the Company may provide notice and an explanation before taking enforcement action, except where doing so is legally prohibited or may compromise security or an investigation.',
      '18.4. Users may contact the Company if they believe their account has been restricted or terminated incorrectly.',
      '18.5. Account deletion does not necessarily remove information that has already been independently received by employers or event organizers.',
      '18.6. The handling of personal information following account deletion is governed by the Privacy Policy and applicable legal requirements.',
    ],
  },
  {
    id: 'disclaimers',
    title: '19. Disclaimers and User Responsibilities',
    content: [
      '19.1. Nexora is provided as a digital platform subject to these Terms and applicable laws.',
      '19.2. The Company does not guarantee that every user-generated post, job listing, internship opportunity, company profile, event, or AI-generated response is accurate or reliable.',
      '19.3. Users are responsible for evaluating information and opportunities before relying on them.',
      '19.4. Nexora does not guarantee: employment or internship placement; selection in recruitment processes; academic success or educational outcomes; the success of independently organized events; the accuracy of every user-generated or AI-generated response; or uninterrupted availability of all platform features.',
      '19.5. Users are responsible for complying with applicable laws when using Nexora.',
      '19.6. Nothing in these Terms excludes rights or protections that users are entitled to under applicable law.',
    ],
  },
  {
    id: 'liability',
    title: '20. Limitation of Liability',
    list: [
      '20.1. The Company will take reasonable measures to maintain the security and functionality of Nexora.',
      '20.2. To the extent permitted by applicable law, the Company will not be responsible for indirect or consequential losses arising solely from circumstances beyond its reasonable control.',
      '20.3. The Company is not responsible for independent statements, conduct, or representations made by users, employers, companies, or event organizers, except to the extent that responsibility arises under applicable law.',
      '20.4. Nothing in these Terms limits the Company\'s liability for its own unlawful conduct, negligence, misconduct, or obligations that cannot legally be excluded.',
      '20.5. Nothing in this section removes mandatory consumer rights or other statutory protections available under Nepalese law.',
    ],
  },
  {
    id: 'violations',
    title: '21. User Responsibility for Violations',
    list: [
      '21.1. Users are responsible for their own unlawful conduct and material violations of these Terms.',
      '21.2. To the extent permitted by applicable law, users may be responsible for direct losses or reasonable costs arising from their fraud, infringement of third-party rights, or unlawful misuse of Nexora.',
      '21.3. This section does not remove the Company\'s own legal responsibilities or create liability beyond what applicable law permits.',
    ],
  },
  {
    id: 'complaints',
    title: '22. Complaints and Dispute Resolution',
    list: [
      '22.1. Users may submit complaints regarding account access, platform functionality, content, recruitment listings, events, or other Nexora-related matters through the Company\'s official contact channels.',
      '22.2. Complaints should contain sufficient details to identify the relevant account, content, event, or issue.',
      '22.3. The Company will review and respond to complaints in accordance with applicable legal requirements and its relevant procedures.',
      '22.4. Users are encouraged to seek an appropriate resolution through the Company\'s official support channels.',
      '22.5. Where a dispute cannot be resolved directly, users may approach the competent authorities or courts in accordance with applicable law.',
    ],
  },
  {
    id: 'governing',
    title: '23. Governing Law and Jurisdiction',
    list: [
      '23.1. These Terms shall be governed by and interpreted in accordance with the laws of Nepal.',
      '23.2. Any dispute arising from the use of Nexora shall be handled by the competent authorities or courts of Nepal, subject to applicable jurisdictional requirements and mandatory legal rights.',
      '23.3. Nothing in these Terms prevents users from exercising their statutory rights under applicable Nepalese law.',
    ],
  },
  {
    id: 'changes',
    title: '24. Changes to These Terms',
    list: [
      '24.1. Riseup-Tech Software Company  may update these Terms when necessary to reflect changes in platform functionality, operational requirements, security practices, or applicable laws.',
      '24.2. The latest version will be published through Nexora or its official website.',
      '24.3. Material changes may be communicated through appropriate platform notifications or other reasonable communication channels.',
      '24.4. Where legally required, users may be asked to review and accept the revised Terms before continuing to use affected services.',
      '24.5. The Company may maintain records of the applicable Terms version and user acceptance for compliance and operational purposes.',
    ],
  },
  {
    id: 'general',
    title: '25. General Provisions',
    list: [
      '25.1. If any provision of these Terms is determined to be invalid or unenforceable, the remaining provisions will continue to apply to the extent permitted by law.',
      '25.2. Failure to enforce any provision does not automatically waive the Company\'s right to enforce it later.',
      '25.3. These Terms, together with the Nexora Privacy Policy and any applicable additional policies, form the agreement governing users\' access to and use of Nexora.',
      '25.4. Where an applicable service-specific agreement conflicts with these general Terms, the service-specific agreement will govern that particular service to the extent of the conflict, subject to applicable law.',
      '25.5. Users may not transfer their rights or obligations under these Terms without the Company\'s written authorization.',
      '25.6. These Terms do not establish an employment, partnership, agency, or joint venture relationship between users and the Company merely because they use Nexora.',
    ],
  },
  {
    id: 'contact',
    title: '26. Official Contact Information',
    content: [
      'For questions, complaints, or requests concerning these Terms & Conditions, users may contact the company.',
    ],
    contactBlock: true,
  },
  {
    id: 'declaration',
    title: '27. User Declaration and Acceptance',
    content: [
      'By selecting "I Agree" or otherwise accepting these Terms during registration, I confirm that:',
    ],
    numbered: [
      'I have read and understood the Nexora Terms & Conditions.',
      'I agree to comply with these Terms and applicable Nexora policies.',
      'The information I provide during registration is accurate to the best of my knowledge.',
      'I understand my responsibilities when publishing content and interacting with other users.',
      'I understand that job and internship opportunities are provided by independent employers and organizations.',
      'I understand that events may be created and managed by independent organizers.',
      'I understand that Nexon AI provides informational assistance and that its responses may not always be accurate.',
      'I understand that my personal information will be processed in accordance with the Nexora Privacy Policy.',
      'I understand that violations of these Terms may result in content restrictions, account suspension, or account termination.',
      'I understand that I may stop using Nexora and request account deletion, subject to applicable legal requirements.',
    ],
    footer:
      'For users who are legally required to obtain parental or guardian consent, the necessary consent or authorization must be obtained separately.',
  },
];

// ================= MAIN COMPONENT =================

export default function TermsAndConditions({ isOpen, onClose, onAccept }) {
  const scrollRef = useRef(null);
  const [activeSection, setActiveSection] = useState('intro');
  const [progress, setProgress] = useState(0);

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setProgress(0);
      setActiveSection('intro');
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
    }
  }, [isOpen]);

  // Track scroll progress + active section
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    const max = el.scrollHeight - el.clientHeight;
    const pct = max > 0 ? (el.scrollTop / max) * 100 : 0;
    setProgress(pct);

    const children = el.querySelectorAll('[data-section-id]');
    const scrollTop = el.scrollTop + 60;
    let current = 'intro';
    children.forEach((child) => {
      if (child.offsetTop <= scrollTop) {
        current = child.getAttribute('data-section-id');
      }
    });
    setActiveSection(current);
  };

  const scrollToSection = (id) => {
    const el = scrollRef.current?.querySelector(`[data-section-id="${id}"]`);
    if (el && scrollRef.current) {
      scrollRef.current.scrollTo({ top: el.offsetTop - 20, behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#061B50] border border-[#00A3FF]/30 rounded-2xl shadow-[0_20px_80px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden"
          >
            {/* ===== HEADER ===== */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/10 shrink-0 bg-[#031A4A]/60">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#00A3FF]/10 border border-[#00A3FF]/30 flex items-center justify-center">
                  <FileText size={18} className="text-[#00A3FF]" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white leading-tight">
                    Terms & Conditions
                  </h2>
                  <p className="text-[10px] sm:text-xs text-gray-400">
                    Nexora · Riseup-Tech Software Company 
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close terms and conditions"
                className="text-gray-400 hover:text-white transition p-2 rounded-lg hover:bg-white/5"
              >
                <X size={20} />
              </button>
            </div>

            {/* ===== PROGRESS BAR ===== */}
            <div className="h-0.5 bg-white/5 shrink-0">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-[#00A3FF] transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* ===== BODY ===== */}
            <div className="flex flex-1 min-h-0">
              {/* Sidebar TOC (desktop) */}
              <aside className="hidden lg:block w-56 shrink-0 border-r border-white/10 bg-[#031A4A]/40 overflow-y-auto custom-scrollbar p-3">
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold px-2 mb-2">
                  Contents
                </p>
                <nav className="space-y-0.5">
                  {sections.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => scrollToSection(s.id)}
                      className={`w-full text-left text-xs px-2 py-1.5 rounded-md transition ${
                        activeSection === s.id
                          ? 'bg-[#00A3FF]/15 text-[#00A3FF] font-semibold'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {s.title}
                    </button>
                  ))}
                </nav>
              </aside>

              {/* Scrollable policy body */}
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex-1 overflow-y-auto custom-scrollbar px-5 sm:px-8 py-6 text-sm text-gray-300 leading-relaxed"
              >
                {/* Meta block */}
                <div className="mb-6 p-4 rounded-xl bg-[#0A1C4F]/60 border border-white/10 text-xs space-y-1.5">
                  <p>
                    <span className="text-gray-500">Operated by: </span>
                    <span className="text-white">Riseup-Tech Software Company </span>
                  </p>
                  <p>
                    <span className="text-gray-500">Product: </span>
                    <span className="text-white">Nexora</span>
                  </p>
                  <p>
                    <span className="text-gray-500">Document Code: </span>
                    <span className="text-white">NEX-USER-001</span>
                  </p>
                  <p>
                    <span className="text-gray-500">Document Version: </span>
                    <span className="text-white">1.0 </span>
                  </p>
                  <p>
                    <span className="text-gray-500">Minimum Age: </span>
                    <span className="text-white">12 Years</span>
                  </p>
                  <p>
                    <span className="text-gray-500">Jurisdiction: </span>
                    <span className="text-white">Nepal</span>
                  </p>
                  <p>
                    <span className="text-gray-500">Website: </span>
                    <a
                      href="https://nexora.riseuptech.com.np"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00A3FF] hover:underline"
                    >
                      nexora.riseuptech.com.np
                    </a>
                  </p>
                  <p>
                    <span className="text-gray-500">Contact: </span>
                    <a
                      href="mailto:mail@riseuptech.com.np"
                      className="text-[#00A3FF] hover:underline"
                    >
                      mail@riseuptech.com.np
                    </a>
                  </p>
                </div>

                {/* Sections */}
                {sections.map((section) => (
                  <section
                    key={section.id}
                    data-section-id={section.id}
                    className="mb-7 scroll-mt-4"
                  >
                    <h3 className="text-[#00A3FF] font-semibold text-sm sm:text-base mb-2.5">
                      {section.title}
                    </h3>

                    {section.content?.map((para, i) => (
                      <p key={i} className="mb-2.5 text-[13px] sm:text-sm text-gray-300">
                        {para}
                      </p>
                    ))}

                    {section.definitions && (
                      <div className="space-y-1.5 mt-2">
                        {section.definitions.map((d, i) => (
                          <div
                            key={i}
                            className="text-[13px] p-2.5 rounded-lg bg-[#0A1C4F]/50 border border-white/5"
                          >
                            <span className="text-[#00A3FF] font-semibold">{d.term}: </span>
                            <span className="text-gray-300">{d.def}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.list && (
                      <div className="space-y-1.5 mt-2">
                        {section.list.map((item, i) => (
                          <p key={i} className="text-[13px] sm:text-sm text-gray-300">
                            {item}
                          </p>
                        ))}
                      </div>
                    )}

                    {section.subsections?.map((sub, i) => (
                      <div key={i} className="mt-3 pl-3 border-l-2 border-[#00A3FF]/20">
                        <h4 className="text-white font-medium text-[12.5px] sm:text-sm mb-1.5">
                          {sub.title}
                        </h4>
                        <p className="text-[13px] sm:text-sm text-gray-400">
                          {sub.content}
                        </p>
                      </div>
                    ))}

                    {section.numbered && (
                      <ol className="list-none space-y-1.5 mt-2">
                        {section.numbered.map((item, i) => (
                          <li key={i} className="text-[13px] sm:text-sm text-gray-300 flex gap-2.5">
                            <span className="text-[#00A3FF] font-semibold shrink-0">
                              {i + 1}.
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    )}

                    {section.footer && (
                      <p className="mt-3 text-[13px] text-gray-400 italic">
                        {section.footer}
                      </p>
                    )}

                    {section.contactBlock && (
                      <div className="mt-3 p-4 rounded-xl bg-[#0A1C4F]/70 border border-[#00A3FF]/20 text-[13px] space-y-1">
                        <p>
                          <span className="text-gray-500">Company: </span>
                          <span className="text-white">Riseup-Tech Software Company </span>
                        </p>
                        <p>
                          <span className="text-gray-500">Platform: </span>
                          <span className="text-white">Nexora</span>
                        </p>
                        <p>
                          <span className="text-gray-500">Country: </span>
                          <span className="text-white">Nepal</span>
                        </p>
                        <p>
                          <span className="text-gray-500">Official Website: </span>
                          <a
                            href="https://nexora.riseuptech.com.np"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#00A3FF] hover:underline"
                          >
                            nexora.riseuptech.com.np
                          </a>
                        </p>
                        <p>
                          <span className="text-gray-500">Company Website: </span>
                          <a
                            href="https://www.riseuptech.com.np"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#00A3FF] hover:underline"
                          >
                            www.riseuptech.com.np
                          </a>
                        </p>
                        <p>
                          <span className="text-gray-500">Email: </span>
                          <a
                            href="mailto:mail@riseuptech.com.np"
                            className="text-[#00A3FF] hover:underline"
                          >
                            mail@riseuptech.com.np
                          </a>
                        </p>
                        <div className="pt-2 mt-2 border-t border-white/10 text-[11.5px] text-gray-400 space-y-1">
                          <p>
                            General inquiries:{' '}
                            <span className="text-white font-medium">Nexora Terms & Conditions Inquiry</span>
                          </p>
                          <p>
                            Violation complaints:{' '}
                            <span className="text-white font-medium">Nexora User Complaint</span>
                          </p>
                          <p>
                            Privacy concerns: refer to the{' '}
                            <span className="text-white font-medium">Nexora Privacy Policy</span>
                          </p>
                        </div>
                      </div>
                    )}
                  </section>
                ))}

                <div className="text-center text-[11px] text-gray-500 py-4 border-t border-white/10 mt-6">
                  Document Owner: Riseup-Tech Software Company  · NEX-USER-001 · Version 1.0
                  <br />
                  <span className="text-gray-600">Status: Approved and Effective</span>
                  <br />
                  <span className="text-gray-600 mt-2 inline-block">END OF TERMS & CONDITIONS</span>
                </div>
              </div>
            </div>

            {/* ===== FOOTER ===== */}
            <div className="px-5 sm:px-6 py-4 border-t border-white/10 flex flex-col sm:flex-row gap-3 shrink-0 bg-[#031A4A]/60">
              <button
                onClick={onClose}
                className="order-2 sm:order-1 flex-1 py-2.5 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition text-sm"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onAccept?.();
                  onClose();
                }}
                className="order-1 sm:order-2 flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-[#00A3FF] text-white font-bold hover:opacity-90 transition text-sm flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={16} />
                I Agree
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}