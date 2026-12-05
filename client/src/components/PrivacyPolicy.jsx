import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';

// ================= POLICY SECTIONS =================

const sections = [
  {
    id: 'intro',
    title: '1. Introduction',
    content: [
      'Nexora is a social, educational, and professional digital platform operated by Riseup-Tech Software Company , Nepal.',
      'Nexora is designed to connect students, individuals, job seekers, companies, and event organizers through a single digital platform. The platform provides features that allow users to create and share posts, discover educational content, like/comment/share, follow and block users, search and apply for jobs and internships, create and manage events, and use Nexon AI for informational search assistance.',
      'This Privacy Policy explains what personal information may be collected when users access Nexora, how that information is used, when it may be shared, and how users can exercise their privacy rights.',
      'Riseup-Tech Software Company  recognizes the importance of protecting personal information and maintaining a safe digital environment for all users, particularly children and teenagers.',
      'By creating an account or using Nexora, users acknowledge that they have been provided access to this Privacy Policy. Where consent is required by applicable law, the appropriate consent will be obtained.',
    ],
  },
  {
    id: 'age',
    title: '2. Minimum Age Requirement',
    content: [
      'Nexora permits individuals aged 12 years and above to create an account, subject to applicable laws and the platform\'s age-related requirements.',
      'For the purposes of this Privacy Policy: users aged 12 to 17 are considered minor users; users aged 18 and above are considered adult users.',
      'Users must provide accurate information about their date of birth during registration and must not provide false age information to bypass age-related restrictions. Nexora may restrict, suspend, or terminate accounts where there is a reasonable basis to believe that users have provided false age information or violated applicable age requirements.',
    ],
    subsections: [
      {
        title: '2.1 Protection of Minor Users',
        content:
          'Nexora recognizes that individuals under 18 years of age require additional privacy and safety considerations. The platform will handle the personal information of minor users in accordance with applicable child protection and privacy laws. Where parental or guardian consent is legally required, the applicable consent must be obtained before the relevant personal information is collected or processed. Nexora will not treat a user\'s registration or acceptance of this policy as a substitute for parental or guardian consent where such consent is legally required. Additional restrictions may apply to social interactions and personal information sharing involving minor users.',
      },
    ],
  },
  {
    id: 'collection',
    title: '3. Personal Information We May Collect',
    content: [
      'Nexora collects or processes personal information depending on the features users access and the information they voluntarily provide. The categories below describe information relevant to the platform\'s existing features. They do not mean that every category is collected from every user.',
    ],
    subsections: [
      {
        title: '3.1 Account and Registration Information',
        content:
          'When users register for Nexora, the platform may process: first name, middle name (where provided), last name, email address, date of birth, gender (where provided or required), account profile information, profile photograph, and authentication information. This information is used to create, identify, and manage user accounts.',
      },
      {
        title: '3.2 Profile Information',
        content:
          'Users may provide additional information through their profiles, including profile picture, personal introduction or biography, educational or professional information, and other information voluntarily added. Information displayed on a public profile may be visible to other Nexora users. Users should avoid including unnecessary sensitive personal information in publicly visible profile fields.',
      },
      {
        title: '3.3 Posts and Educational Content',
        content:
          'When users create or interact with posts, Nexora may process: post text and descriptions, uploaded photographs and media, educational content, comments and replies, likes and reactions, sharing activity, and related interaction information. Users are responsible for ensuring their published content does not violate the rights or privacy of others. Publicly shared content may be accessible to other Nexora users.',
      },
      {
        title: '3.4 Following, Followers, and Blocking',
        content:
          'Nexora provides social features that allow users to follow, unfollow, block, and unblock accounts. Information related to these activities — including accounts followed, accounts following a user, blocking relationships, and relevant interaction records — may be processed to operate these features.',
      },
      {
        title: '3.5 Job Search and Applications',
        content:
          'Nexora allows users to discover jobs and submit applications to companies. Depending on the application functionality, Nexora may process: job search activity, listings viewed, saved opportunities, likes and comments on postings, information submitted through application forms, applicant contact details, CVs/resumes (where supported), and application status information. When a user submits a job application, the information included may be made available to the relevant company or employer for recruitment purposes.',
      },
      {
        title: '3.6 Internship Search and Applications',
        content:
          'When users interact with internship features, the platform may process: internship searches, saved opportunities, likes and comments, application information, applicant-provided details and supporting documents (where supported), and related application records. Information submitted through an internship application may be shared with the company or organization responsible for that opportunity.',
      },
      {
        title: '3.7 Company Information',
        content:
          'Companies using Nexora to publish opportunities may provide: company name, profile details, business description, contact information, job descriptions, internship descriptions, and recruitment-related information. This information is used to display and manage company profiles and opportunities.',
      },
      {
        title: '3.8 Events and Event Management',
        content:
          'Nexora provides event features supporting hackathons, seminars, exhibitions, educational events, and similar activities. When users create, manage, or participate in events, Nexora may process: event title and description, event date and details, organizer information, event-related submissions, participant registration information (where supported), and information submitted through event forms. Information provided during registration may be shared with the relevant event organizer when necessary.',
      },
      {
        title: '3.9 Nexon AI Information',
        content:
          'When users interact with Nexon AI, the following may be processed: questions submitted, search queries and prompts, information provided as part of a question, AI-generated responses, and relevant technical information required to process requests. Users should not submit passwords, identity documents, confidential records, financial information, or unnecessary sensitive personal information through Nexon AI. AI-generated responses may be inaccurate, incomplete, or outdated — users should independently verify important information.',
      },
    ],
  },
  {
    id: 'usage',
    title: '4. How We Use Personal Information',
    content: [
      'Nexora uses personal information only for purposes related to providing, maintaining, and improving its existing platform features and meeting applicable legal obligations.',
    ],
    subsections: [
      {
        title: '4.1 Account Management',
        content:
          'Creating user accounts, managing registration and login, maintaining user profiles, supporting account-related operations, and protecting account security.',
      },
      {
        title: '4.2 Social and Educational Features',
        content:
          'Publishing and displaying posts, enabling likes/comments/shares, managing follow/block functionality, displaying educational content, and supporting user interactions.',
      },
      {
        title: '4.3 Jobs and Internships',
        content:
          'Displaying opportunities, enabling searches, managing saved opportunities, processing applications, and sharing relevant application information with the responsible employer.',
      },
      {
        title: '4.4 Company Features',
        content:
          'Displaying company profiles, supporting job/internship publishing, and managing recruitment-related information.',
      },
      {
        title: '4.5 Events Management',
        content:
          'Supporting event creation, displaying event information, supporting event management, and processing participant registration information.',
      },
      {
        title: '4.6 Nexon AI',
        content:
          'Processing user questions, providing informational search assistance, generating explanations, and maintaining AI feature functionality.',
      },
      {
        title: '4.7 Security and Platform Operations',
        content:
          'Identifying suspicious activity, addressing reports, investigating violations, maintaining reliability, and complying with legal requirements.',
      },
    ],
  },
  {
    id: 'sharing',
    title: '5. How Information May Be Shared',
    content: [
      'Riseup-Tech Software Company  does not sell users\' personal information as a commercial data product. However, certain information may be shared when necessary to provide the features users choose to access.',
    ],
    subsections: [
      {
        title: '5.1 Information Shared with Employers',
        content:
          'When users submit job or internship applications, the information included may be shared with the relevant company or employer for recruitment purposes. Once application information is provided to an employer, the employer may process it under its own privacy practices and applicable legal obligations.',
      },
      {
        title: '5.2 Information Shared with Event Organizers',
        content:
          'Where event registration is available, information submitted by participants may be made available to the relevant event organizer for event-related management. Users should review the information requested before submitting it.',
      },
      {
        title: '5.3 Information Visible to Other Users',
        content:
          'Information users intentionally publish through public profiles, posts, comments, or other social features may be visible to other Nexora users, depending on the platform\'s functionality and available privacy settings.',
      },
      {
        title: '5.4 Technical Service Providers',
        content:
          'Nexora may rely on third-party technical service providers to support implemented services. Such providers may process relevant information on behalf of Nexora where necessary for their assigned technical functions.',
      },
      {
        title: '5.5 Legal Disclosure',
        content:
          'Personal information may be disclosed when required by applicable law, a valid legal obligation, or a lawful request from an authorized authority. Information will not be disclosed beyond what is legally required or otherwise permitted.',
      },
    ],
  },
  {
    id: 'public',
    title: '6. Public Content and User Responsibilities',
    content: [
      'Content shared publicly may be viewed, copied, or shared by other users. Users are responsible for the personal information they choose to include in public posts, comments, profile descriptions, or other publicly accessible areas.',
      'Users should not publicly share: passwords or login credentials, personal identification documents, private home addresses, sensitive contact information, confidential personal or family information, or private information belonging to another person without appropriate authorization.',
      'Blocking another user does not necessarily remove previously published public content or information that another user has already accessed. Users should carefully review their content before publishing it.',
    ],
  },
  {
    id: 'children',
    title: '7. Children\'s and Minor Users\' Privacy',
    content: [
      'Nexora permits users aged 12 years and above. Users under 18 years of age are considered children or minor users under the applicable child protection framework in Nepal.',
      'Riseup-Tech Software Company  recognizes the importance of protecting children\'s privacy, dignity, personal information, and online safety.',
    ],
    subsections: [
      {
        title: '7.1 Personal Information of Minor Users',
        content:
          'Personal information relating to minor users will be handled with particular care. Where applicable law requires parental or guardian consent for the collection, use, or disclosure of a minor\'s personal information, the required consent must be obtained. The company will not knowingly use a minor\'s personal information for purposes unrelated to platform functionality or applicable legal requirements.',
      },
      {
        title: '7.2 Social Interaction Safety',
        content:
          'Minor users should avoid sharing personal contact details, private photographs, home addresses, passwords, or other sensitive information with unknown individuals. Where required by applicable app-store policies, additional adult-action mechanisms and adult management of social features must be implemented before such features are made available to child users.',
      },
      {
        title: '7.3 Inappropriate Content and Conduct',
        content:
          'Nexora does not permit the use of its platform for child sexual abuse, exploitation, grooming, or other activities that endanger children. Users should report inappropriate content, harassment, exploitation, or suspicious behavior through available reporting channels.',
      },
      {
        title: '7.4 Parental and Guardian Concerns',
        content:
          'Parents and legal guardians who have concerns about a minor\'s personal information or privacy on Nexora may contact the company using the contact information provided in this policy. Requests will be reviewed in accordance with applicable laws and the circumstances of the request.',
      },
      {
        title: '7.5 Protection of Children\'s Identity',
        content:
          'Personal information, photographs, and identifying details relating to children will be handled with due regard to their privacy rights and applicable child protection laws. The company will take appropriate action when it becomes aware of content or activities that violate applicable child safety requirements.',
      },
    ],
  },
  {
    id: 'ai',
    title: '8. Nexon AI and Information Accuracy',
    content: [
      'Nexon AI is designed to provide basic informational search assistance and explanations of general questions. It is an AI-powered information feature and should not be treated as a guaranteed source of accurate or professional advice.',
      'AI-generated information may contain errors, responses may be incomplete or outdated, users should verify important educational information, medical information should not replace advice from qualified healthcare professionals, engineering or technical information should be independently verified before practical application, and users should not rely solely on AI responses when making important personal, academic, or professional decisions.',
      'Information submitted to Nexon AI may be processed by the AI service provider used by the feature.',
    ],
  },
  {
    id: 'security',
    title: '9. Data Security',
    content: [
      'Riseup-Tech Software Company  recognizes its responsibility to protect personal information processed through Nexora. The company will take appropriate technical and organizational measures, based on the platform\'s actual infrastructure and operational requirements, to reduce the risk of unauthorized access, unauthorized disclosure, improper alteration, loss or destruction of personal information, and misuse of account information.',
      'Access to personal information should be limited to authorized individuals who require such access for legitimate platform operations. No internet-based platform can guarantee absolute security. Users should also take reasonable steps to protect their account credentials and personal information.',
    ],
  },
  {
    id: 'retention',
    title: '10. Data Retention and Account Deletion',
    content: [
      'Personal information should not be retained longer than reasonably necessary for the purposes for which it was collected, except where a longer retention period is required or permitted by applicable law.',
      'The actual retention period may depend on the type of information, the purpose for which it was collected, the user\'s account status, relevant legal obligations, and legitimate security and record-keeping requirements.',
      'Users may request deletion of their Nexora accounts through the account deletion mechanism made available by the platform. When an account deletion request is received, the company will process it according to its applicable deletion procedures. Certain information may need to be retained where required by law or necessary for legitimate legal or security purposes.',
      'Account deletion does not necessarily remove information that has already been independently received or retained by an employer, event organizer, or another recipient in accordance with applicable law.',
    ],
  },
  {
    id: 'rights',
    title: '11. User Privacy Rights',
    content: [
      'Subject to applicable law, users may have the right to request access to their personal information, request correction of inaccurate information, request deletion of eligible personal information, ask how their personal information is being used, withdraw consent where consent is the applicable legal basis for processing, and submit privacy-related complaints or concerns.',
      'Parents or legal guardians may also contact the company regarding privacy concerns involving minor users, subject to applicable legal requirements.',
      'To submit a privacy request, users may contact: mail@riseuptech.com.np. The company may request reasonable information to verify the identity and authority of the person making a request before processing it.',
    ],
  },
  {
    id: 'thirdparty',
    title: '12. Third-Party Services and External Platforms',
    content: [
      'Nexora may use external technical services to support the operation of its existing features. Depending on the actual implementation, these services may relate to account authentication, application hosting, data storage, image and media processing, AI-powered information processing, and other necessary technical operations.',
      'The use of a third-party service does not mean that all user information is automatically shared with that service. Only information required for the relevant technical function should be processed by the respective provider. External websites or services accessed through links within Nexora may have their own privacy policies and practices.',
    ],
  },
  {
    id: 'international',
    title: '13. International Data Processing',
    content: [
      'If any third-party service provider processes or stores Nexora user information outside Nepal, the applicable data transfers and processing arrangements must be handled in accordance with relevant legal requirements. The locations of relevant service providers and applicable international data-processing arrangements should be identified through the company\'s technical review.',
    ],
  },
  {
    id: 'cookies',
    title: '14. Cookies and Similar Technologies',
    content: [
      'Where Nexora\'s website uses cookies or similar technologies, the relevant technologies may process technical information necessary for website functionality, security, or other disclosed purposes. The use of such technologies will depend on the actual website implementation. Details of cookies or tracking technologies will be disclosed where applicable.',
    ],
  },
  {
    id: 'changes',
    title: '15. Changes to This Privacy Policy',
    content: [
      'Riseup-Tech Software Company  may update this Privacy Policy when necessary to reflect changes in existing Nexora features, actual data collection and processing practices, technical infrastructure, applicable legal requirements, and privacy and security practices.',
      'Material changes will be communicated through appropriate channels. The updated version will be published on the official Nexora website, together with the relevant revision information. Users are encouraged to review this policy periodically.',
    ],
  },
  {
    id: 'contact',
    title: '16. Contact Information and Privacy Complaints',
    content: [
      'For questions, requests, or complaints concerning this Privacy Policy or the processing of personal information through Nexora, users may contact the company.',
    ],
    contactBlock: true,
  },
  {
    id: 'final',
    title: '17. Final Notice',
    content: [
      'This Privacy Policy describes the privacy principles applicable to Nexora and its currently available features. The company will process personal information according to the actual platform functionality, applicable technical arrangements, and relevant legal requirements.',
      'Nothing in this policy is intended to authorize the collection, use, or disclosure of personal information beyond what is necessary, lawful, and properly disclosed to users.',
    ],
  },
];

// ================= MAIN COMPONENT =================

export default function PrivacyPolicy({ isOpen, onClose, onAccept }) {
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

    // Determine which section is in view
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
                  <ShieldCheck size={18} className="text-[#00A3FF]" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white leading-tight">
                    Privacy Policy
                  </h2>
                  <p className="text-[10px] sm:text-xs text-gray-400">
                    Nexora · Riseup-Tech Software Company 
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close privacy policy"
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
                    <span className="text-gray-500">Document Version: </span>
                    <span className="text-white">1.0</span>
                  </p>
                  <p>
                    <span className="text-gray-500">Minimum Age: </span>
                    <span className="text-white">12 Years</span>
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
                    <span className="text-gray-500">Privacy Contact: </span>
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

                    {section.contactBlock && (
                      <div className="mt-3 p-4 rounded-xl bg-[#0A1C4F]/70 border border-[#00A3FF]/20 text-[13px] space-y-1">
                        <p>
                          <span className="text-gray-500">Company: </span>
                          <span className="text-white">Riseup-Tech Software Company </span>
                        </p>
                        <p>
                          <span className="text-gray-500">Product: </span>
                          <span className="text-white">Nexora</span>
                        </p>
                        <p>
                          <span className="text-gray-500">Country: </span>
                          <span className="text-white">Nepal</span>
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
                        <div className="pt-2 mt-2 border-t border-white/10 text-[11.5px] text-gray-400 space-y-1">
                          <p>
                            Please use the subject line:{' '}
                            <span className="text-white font-medium">Nexora Privacy Request</span>
                          </p>
                          <p>
                            For child safety matters, use:{' '}
                            <span className="text-white font-medium">Nexora Child Safety Concern</span>
                          </p>
                        </div>
                      </div>
                    )}
                  </section>
                ))}

                <div className="text-center text-[11px] text-gray-500 py-4 border-t border-white/10 mt-6">
                  Document Owner: Riseup-Tech Software Company  · Version 1.0
                  <br />
                  <span className="text-gray-600">END OF PRIVACY POLICY</span>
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
                I Accept
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}