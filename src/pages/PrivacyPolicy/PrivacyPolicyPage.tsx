import { Link } from 'react-router';
import { LegalLayout, ToConfirm, type LegalSection } from '../../components/legal/LegalLayout';
import { siteConfig } from '../../config/site';

const SECTIONS: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    content: (
      <>
        <p>
          This website is operated by {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), an
          independent game development studio. For the purposes of UK data protection law, {siteConfig.name} is the
          controller of personal information submitted through this website.
        </p>
        <p>
          <ToConfirm>
            Full legal entity name, registered address and (if applicable) company registration number and ICO registration
            reference.
          </ToConfirm>
        </p>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    title: 'Information we collect',
    content: (
      <>
        <p>We only collect the information you choose to send us through the contact form:</p>
        <ul>
          <li>your full name;</li>
          <li>your email address;</li>
          <li>the type of enquiry you select;</li>
          <li>the subject and content of your message; and</li>
          <li>confirmation that you have read this Privacy Policy.</li>
        </ul>
        <h3>Technical information</h3>
        <p>
          When you submit the form, your IP address is used briefly, in memory, to prevent spam and abuse (rate
          limiting). It is not stored in our records. Our hosting provider may also process standard technical
          information, such as IP addresses and browser details, in its server logs to deliver and secure the website.
        </p>
        <p>
          This website does not use analytics, advertising or tracking technologies. See our{' '}
          <Link to="/cookie-policy">Cookie Policy</Link> for details.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use-it',
    title: 'How we use your information',
    content: (
      <>
        <p>We use the information you submit to:</p>
        <ul>
          <li>read and respond to your enquiry;</li>
          <li>follow up on collaboration, business or press conversations you have started with us; and</li>
          <li>keep the contact form secure and protect it from spam and misuse.</li>
        </ul>
        <p>
          We do not sell your information, use it for marketing without your separate permission, or use it for automated
          decision-making.
        </p>
        <h3>Lawful basis</h3>
        <p>
          We process your information on the basis of our <strong>legitimate interests</strong> in responding to enquiries
          sent to the studio and keeping our website secure. Where your enquiry relates to entering into an agreement with
          us, we may also rely on processing being necessary to take steps at your request before entering into a contract.
        </p>
      </>
    ),
  },
  {
    id: 'email-processing',
    title: 'How enquiries are handled',
    content: (
      <>
        <p>
          When you press &ldquo;Send message&rdquo;, your enquiry is validated on our server and forwarded as an email to
          the studio&rsquo;s inbox using a transactional email service. Your email address is set as the
          &ldquo;reply-to&rdquo; address so we can respond to you directly.
        </p>
        <p>
          Enquiries are not stored in a website database. They are held in the studio&rsquo;s email account, where only
          authorised people can access them.
        </p>
      </>
    ),
  },
  {
    id: 'third-parties',
    title: 'Service providers',
    content: (
      <>
        <p>We use a small number of trusted providers to run this website:</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Provider</th>
              <th scope="col">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Netlify, Inc.</td>
              <td>Website hosting and the secure server function that processes contact form submissions.</td>
            </tr>
            <tr>
              <td>Resend</td>
              <td>Delivering contact form submissions to the studio&rsquo;s inbox by email.</td>
            </tr>
            <tr>
              <td>
                <ToConfirm>Email inbox provider</ToConfirm>
              </td>
              <td>Storing and managing received enquiries.</td>
            </tr>
          </tbody>
        </table>
        <p>
          Some of these providers may process information outside the UK, including in the United States. Where this
          happens, we rely on appropriate safeguards recognised under UK data protection law, such as the UK International
          Data Transfer Addendum or the UK–US data bridge, as offered by each provider.{' '}
          <ToConfirm>Confirm the transfer mechanism offered by each provider once accounts are set up.</ToConfirm>
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep information',
    content: (
      <p>
        We keep enquiries only for as long as needed to deal with them and any follow-up conversation, and then delete
        them. As a guide, enquiries that do not lead to an ongoing relationship are deleted within{' '}
        <ToConfirm>24 months</ToConfirm> of our last contact with you.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'Keeping information secure',
    content: (
      <>
        <p>We take appropriate technical and organisational measures to protect your information, including:</p>
        <ul>
          <li>encrypted (HTTPS) connections for the whole website;</li>
          <li>server-side validation and sanitisation of every submission;</li>
          <li>keeping API keys and credentials in secure server-side configuration, never in the browser; and</li>
          <li>not recording the content of your message in server logs.</li>
        </ul>
        <p>No method of transmission over the internet is completely secure, but we work hard to protect what you share.</p>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    content: (
      <>
        <p>Under the UK GDPR and the Data Protection Act 2018 you have the right to:</p>
        <ul>
          <li>ask for a copy of the personal information we hold about you;</li>
          <li>ask us to correct inaccurate or incomplete information;</li>
          <li>ask us to delete your information;</li>
          <li>ask us to restrict how we use your information;</li>
          <li>object to our use of your information where we rely on legitimate interests; and</li>
          <li>ask for your information to be transferred to another organisation, where applicable.</li>
        </ul>
        <p>
          You also have the right to complain to the Information Commissioner&rsquo;s Office (ICO), the UK&rsquo;s data
          protection regulator, at{' '}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
            ico.org.uk
          </a>
          . We would, however, appreciate the chance to address your concerns first.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Privacy enquiries',
    content: (
      <p>
        To exercise any of your rights or ask a question about this policy, please use our{' '}
        <Link to="/contact">contact form</Link> and choose &ldquo;Other&rdquo; as the enquiry type, with
        &ldquo;Privacy&rdquo; in the subject.{' '}
        <ToConfirm>A dedicated privacy contact email address, if preferred.</ToConfirm>
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    content: (
      <p>
        We may update this policy as the studio and website grow, for example if we introduce new services. The
        &ldquo;last updated&rdquo; date at the top of this page shows when it was last revised.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title={['Privacy', <span key="p" className="gradient-text">Policy.</span>]}
      intro={<p>How {siteConfig.name} collects, uses and protects the information you share with us through this website.</p>}
      updated="December 2026"
      sections={SECTIONS}
    />
  );
}
