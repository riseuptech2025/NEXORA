// src/data/policies/cookiesPolicy.jsx
import React from 'react';
import { FiPieChart } from 'react-icons/fi';
import { DocHeader, H2, H3, P, UL, Strong, COMPANY, WEBSITE, EMAIL } from './shared';

export default {
  slug: 'cookies-policy',
  title: 'Cookies Policy',
  icon: FiPieChart,
  short: 'What cookies we use, why we use them, and how you can control them.',
  content: (
    <>
      <DocHeader
        code="NXR-PRV-COOKIE-001"
        version="1.0"
        lastUpdated="5 December 2026"
        contactLabel="Privacy Contact"
        contactEmail={EMAIL}
      />

      <H2>1. Introduction</H2>
      <P>This Cookies Policy explains how Nexora, a digital platform operated by {COMPANY}, may use cookies and similar technologies when users visit or interact with its website and web-based services.</P>
      <P>Cookies and similar technologies may help websites function properly, maintain security, remember certain preferences, and understand how visitors interact with online services.</P>
      <P>This policy explains what cookies are, why they may be used, what types of cookies may be relevant to Nexora, and how users can manage their cookie preferences.</P>
      <P>This Cookies Policy should be read together with the Nexora Privacy Policy and Terms &amp; Conditions.</P>

      <H2>2. What Are Cookies?</H2>
      <P>Cookies are small text files that websites may store on a user's browser or device when the user visits a website.</P>
      <P>They allow a website to recognize a browser or remember certain information between visits or during a browsing session.</P>
      <P>Depending on their purpose, cookies may help a website:</P>
      <UL>
        <li>Maintain essential website functionality.</li>
        <li>Support secure access and authentication.</li>
        <li>Remember user preferences.</li>
        <li>Improve website performance.</li>
        <li>Understand website usage and visitor interactions.</li>
        <li>Support other disclosed website functions.</li>
      </UL>
      <P>Cookies do not all perform the same function. Their use depends on the website's actual technical implementation.</P>

      <H2>3. Similar Technologies</H2>
      <P>In addition to cookies, Nexora may use similar technologies where implemented and necessary for website functionality or other disclosed purposes.</P>
      <P>These technologies may include:</P>
      <UL>
        <li>Local storage.</li>
        <li>Session storage.</li>
        <li>Pixels or tracking technologies.</li>
        <li>Similar browser-based technologies.</li>
      </UL>
      <P>Such technologies may store or access information on a user's device or process information about website interactions.</P>
      <P>Their use will depend on the actual implementation and applicable legal requirements.</P>

      <H2>4. Types of Cookies</H2>
      <P>Depending on the technologies implemented on Nexora, the following categories may be relevant.</P>
      <H3>4.1 Strictly Necessary Cookies</H3>
      <P>These cookies are used where necessary to support essential website functions. They may help with:</P>
      <UL>
        <li>Website operation.</li>
        <li>Session management.</li>
        <li>Authentication and account access.</li>
        <li>Security and protection against unauthorized activities.</li>
        <li>Maintaining essential service functionality.</li>
      </UL>
      <P>Where strictly necessary cookies are exempt from consent requirements under applicable law, they may be used without optional cookie consent.</P>
      <H3>4.2 Functional or Preference Cookies</H3>
      <P>These cookies may remember certain user preferences and settings to provide a more convenient website experience. Depending on implementation, they may support:</P>
      <UL>
        <li>Remembering selected preferences.</li>
        <li>Maintaining certain interface settings.</li>
        <li>Improving consistency between website visits.</li>
      </UL>
      <H3>4.3 Analytics or Performance Cookies</H3>
      <P>If analytics technologies are implemented, these cookies may help understand how visitors interact with Nexora. They may be used to understand:</P>
      <UL>
        <li>Website traffic.</li>
        <li>Frequently visited pages.</li>
        <li>General navigation patterns.</li>
        <li>Website performance.</li>
        <li>Technical errors and usability issues.</li>
      </UL>
      <P>Analytics cookies will only be used where implemented and in accordance with applicable consent requirements.</P>
      <H3>4.4 Advertising or Marketing Cookies</H3>
      <P>If advertising or marketing technologies are introduced in the future, they may use cookies or similar technologies to support advertising-related functions.</P>
      <P>Such technologies may help measure advertising interactions or support relevant advertising activities.</P>
      <P>Nexora does not claim to use advertising or marketing cookies unless those technologies are actually implemented and appropriately disclosed.</P>

      <H2>5. How Nexora May Use Cookies</H2>
      <P>Depending on the actual website implementation, cookies and similar technologies may be used for the following purposes:</P>
      <UL>
        <li>Maintaining website functionality.</li>
        <li>Supporting secure user sessions.</li>
        <li>Supporting account authentication.</li>
        <li>Remembering applicable preferences.</li>
        <li>Improving website reliability and performance.</li>
        <li>Understanding website usage where analytics tools are implemented.</li>
        <li>Detecting technical problems and supporting website maintenance.</li>
        <li>Supporting other disclosed and legitimate website functions.</li>
      </UL>
      <P>Nexora will not use cookies for purposes beyond those disclosed and permitted under applicable law.</P>

      <H2>6. First-Party and Third-Party Cookies</H2>
      <H3>6.1 First-Party Cookies</H3>
      <P>First-party cookies are created or managed by the website being visited.</P>
      <P>Nexora may use first-party cookies where necessary for its own website functionality, security, session management, or other disclosed purposes.</P>
      <H3>6.2 Third-Party Cookies</H3>
      <P>Third-party cookies are created or managed by external service providers whose technologies may be integrated into a website.</P>
      <P>Depending on actual implementation, third-party technologies may relate to:</P>
      <UL>
        <li>Website analytics.</li>
        <li>Security services.</li>
        <li>Authentication services.</li>
        <li>Embedded external content.</li>
        <li>Other technical services.</li>
      </UL>
      <P>Third-party providers may process information according to their own privacy policies and applicable contractual arrangements.</P>
      <P>The identity of relevant third-party providers and the technologies they use should be disclosed when those services are actually implemented.</P>
      <P>Nexora does not claim that any particular third-party cookie provider is used unless confirmed by its technical implementation.</P>

      <H2>7. Session and Persistent Cookies</H2>
      <H3>7.1 Session Cookies</H3>
      <P>Session cookies are generally temporary and are removed when the relevant browser session ends, depending on the cookie's configuration.</P>
      <P>They may support functions such as session management and website navigation.</P>
      <H3>7.2 Persistent Cookies</H3>
      <P>Persistent cookies remain stored on a user's device for a specified period or until they are deleted.</P>
      <P>They may support functions such as remembering preferences or maintaining certain website settings.</P>
      <P>The duration of individual cookies depends on their actual configuration and purpose.</P>

      <H2>8. Cookie Consent and User Choices</H2>
      <P>Nexora will provide appropriate information and cookie choices where required by applicable law.</P>
      <P>Where consent is legally required for optional cookies or similar technologies, those technologies should not be activated before the required consent is obtained.</P>
      <P>Users should be able to make informed choices about optional cookie categories where applicable.</P>
      <P>Depending on the website's implemented cookie management functionality, users may be able to:</P>
      <UL>
        <li>Accept optional cookies.</li>
        <li>Reject optional cookies.</li>
        <li>Select specific cookie categories.</li>
        <li>Change previously selected preferences.</li>
        <li>Withdraw consent where consent is the applicable legal basis.</li>
      </UL>
      <P>Strictly necessary cookies may remain active where they are required for essential website functions and are permitted without consent under applicable law.</P>

      <H2>9. How to Manage or Disable Cookies</H2>
      <P>Users can manage or delete cookies through their web browser settings.</P>
      <P>Most modern browsers allow users to:</P>
      <UL>
        <li>View stored cookies.</li>
        <li>Delete existing cookies.</li>
        <li>Block all cookies.</li>
        <li>Block cookies from selected websites.</li>
        <li>Receive notifications when websites attempt to store cookies.</li>
        <li>Configure other privacy-related browser settings.</li>
      </UL>
      <P>The exact steps depend on the browser being used.</P>
      <P>Please note that disabling certain cookies may affect website functionality. For example, some essential features, account sessions, or saved preferences may not operate as intended.</P>
      <P>Changing browser settings does not necessarily remove all information collected through other technologies.</P>

      <H2>10. Cookie Retention</H2>
      <P>The retention period of cookies depends on their purpose, configuration, and the technology involved.</P>
      <P>Session cookies generally remain active for the relevant browsing session.</P>
      <P>Persistent cookies may remain on a device until their configured expiration date or until the user deletes them.</P>
      <P>Nexora will determine applicable retention periods based on the actual cookies and technologies used.</P>
      <P>The company will not claim a specific cookie expiration period without verifying the relevant technical configuration.</P>

      <H2>11. Personal Information and Cookies</H2>
      <P>Some cookies and similar technologies may collect or process information that relates to an identifiable user or device. Depending on their purpose, this information may include:</P>
      <UL>
        <li>Browser-related information.</li>
        <li>Device-related information.</li>
        <li>Session identifiers.</li>
        <li>Website interaction information.</li>
        <li>Technical information relating to website usage.</li>
        <li>Preferences stored through the website.</li>
      </UL>
      <P>Where such information constitutes personal information, it will be handled in accordance with the Nexora Privacy Policy and applicable data protection requirements.</P>
      <P>For additional information about personal information collection, use, disclosure, retention, and user rights, please refer to the Nexora Privacy Policy.</P>

      <H2>12. Data Security</H2>
      <P>{COMPANY} recognizes the importance of protecting information processed through Nexora.</P>
      <P>The company will take appropriate technical and organizational measures, based on the actual website implementation and operational requirements, to reduce the risks associated with unauthorized access, disclosure, alteration, or misuse of information.</P>
      <P>Users should also take reasonable precautions when accessing Nexora through shared or public devices.</P>
      <P>No internet-based system can guarantee absolute security.</P>

      <H2>13. Cookies on External Websites</H2>
      <P>Nexora may contain links to external websites or services.</P>
      <P>External websites may use their own cookies and similar technologies independently of Nexora.</P>
      <P>{COMPANY} does not control the independent cookie practices of external websites.</P>
      <P>Users should review the relevant privacy and cookies policies before interacting with external websites or providing personal information to them.</P>

      <H2>14. Changes to This Cookies Policy</H2>
      <P>{COMPANY} may update this Cookies Policy when necessary to reflect changes in:</P>
      <UL>
        <li>Nexora website functionality.</li>
        <li>Cookie and tracking technology implementation.</li>
        <li>Third-party service integrations.</li>
        <li>Data protection and privacy practices.</li>
        <li>Applicable legal requirements.</li>
      </UL>
      <P>Updated versions will be published through Nexora's official website.</P>
      <P>The document version and revision information will be updated where appropriate.</P>
      <P>Users are encouraged to review this policy periodically.</P>

      <H2>15. Contact Information</H2>
      <P>For questions, concerns, or requests relating to this Cookies Policy, users may contact:</P>
      <UL>
        <li><Strong>Company Name:</Strong> {COMPANY}</li>
        <li><Strong>Product:</Strong> Nexora</li>
        <li><Strong>Country:</Strong> Nepal</li>
        <li><Strong>Email:</Strong> <a href={`mailto:${EMAIL}`} className="text-[#00A3FF] hover:underline">{EMAIL}</a></li>
        <li><Strong>Website:</Strong> <a href={WEBSITE} className="text-[#00A3FF] hover:underline">{WEBSITE}</a></li>
      </UL>
      <P>Please use the subject line: <Strong>Nexora Cookies Policy Inquiry</Strong></P>

      <H2>16. Final Notice</H2>
      <P>This Cookies Policy describes the principles applicable to the use of cookies and similar technologies on Nexora.</P>
      <P>The actual cookies, their purposes, providers, retention periods, and consent requirements will depend on the technologies implemented on the website.</P>
      <P>{COMPANY} will maintain this policy in accordance with the actual website functionality, its privacy practices, and applicable legal requirements.</P>
      <P>Nothing in this policy should be interpreted as confirmation that a particular cookie, analytics service, advertising technology, or third-party tracking tool is currently active unless it has been verified.</P>
    </>
  ),
};