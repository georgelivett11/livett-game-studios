import { Link } from 'react-router';
import { LegalLayout, type LegalSection } from '../../components/legal/LegalLayout';
import { siteConfig } from '../../config/site';

const SECTIONS: LegalSection[] = [
  {
    id: 'summary',
    title: 'The short version',
    content: (
      <>
        <p>
          <strong>This website does not set any cookies.</strong> It does not use analytics, advertising, social media
          embeds or any other tracking technology, so there is no cookie banner to accept or reject.
        </p>
        <p>Fonts and images are served from our own website, so your visit is not shared with third-party font or content networks.</p>
      </>
    ),
  },
  {
    id: 'what-are-cookies',
    title: 'What are cookies?',
    content: (
      <p>
        Cookies are small text files that websites place on your device. Similar technologies, such as your browser&rsquo;s
        local storage, can store information in a comparable way. UK law (the Privacy and Electronic Communications
        Regulations) requires consent for these technologies unless they are strictly necessary for a service you have
        requested.
      </p>
    ),
  },
  {
    id: 'what-we-use',
    title: 'What we use',
    content: (
      <>
        <table>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Type</th>
              <th scope="col">Purpose</th>
              <th scope="col">Duration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>livett-motion</td>
              <td>Local storage (strictly necessary)</td>
              <td>
                Remembers your choice if you use the &ldquo;Pause motion&rdquo; control to stop animations. It is only
                created when you press that control and is never sent to us.
              </td>
              <td>Until you resume motion or clear your browser storage</td>
            </tr>
          </tbody>
        </table>
        <p>
          Because this item only stores a preference you have explicitly asked us to remember, it is exempt from consent
          requirements. You can remove it at any time by pressing &ldquo;Play animations&rdquo; or clearing your
          browser&rsquo;s site data.
        </p>
      </>
    ),
  },
  {
    id: 'contact-form',
    title: 'The contact form',
    content: (
      <p>
        Submitting the contact form does not set cookies. How we handle the information you send is explained in our{' '}
        <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: 'future-changes',
    title: 'If this changes',
    content: (
      <p>
        If {siteConfig.name} ever introduces optional cookies — for example, privacy-friendly analytics — we will update
        this policy first and ask for your consent before any optional technology is used. You would be able to accept,
        reject or change your choice at any time.
      </p>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title={['Cookie', <span key="c" className="gradient-text">Policy.</span>]}
      intro={<p>A clear explanation of the cookies and similar technologies used on this website — which is to say, almost none.</p>}
      updated="December 2026"
      sections={SECTIONS}
    />
  );
}
