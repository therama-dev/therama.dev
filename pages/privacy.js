import LegalPage from '../components/legal-page'
import { site, socials } from '../lib/site'

const sections = [
  {
    heading: 'Who we are',
    body: [
      `${site.url} is the personal website of ${site.name}. It presents my profile, projects and contact links.`,
    ],
  },
  {
    heading: 'Information we collect',
    body: [
      'This site does not have accounts, sign-up forms or comment sections, so it does not ask you for personal information.',
      'When you visit, analytics tools record basic usage information such as the pages you view, how long you stay, your approximate location at country or city level, your browser and device type, and the site you came from.',
    ],
  },
  {
    heading: 'Cookies and analytics',
    body: [
      'This site uses Google Analytics to understand how visitors use the site. Google Analytics sets cookies on your browser and processes the usage information described above. You can learn how Google uses this data at policies.google.com/technologies/partner-sites.',
      'You can stop Google Analytics from collecting data by installing the Google Analytics opt-out browser add-on, available from tools.google.com/dlpage/gaoptout, or by blocking cookies in your browser settings.',
    ],
  },
  {
    heading: 'Advertising',
    body: [
      'This site may display advertisements served by Google AdSense. Google and its partners may use cookies, including the DoubleClick cookie, to show ads based on your prior visits to this site and other sites on the internet.',
      'You can opt out of personalised advertising by visiting adssettings.google.com. You can also opt out of third-party vendor cookies for personalised ads at www.aboutads.info.',
      'Google’s use of advertising cookies and data is described in its advertising privacy policy at policies.google.com/technologies/ads.',
    ],
  },
  {
    heading: 'Links to other sites',
    body: [
      'This site links to other websites, including the social profiles listed in the footer and sister sites on the therama.dev domain. Those sites have their own privacy policies, which I do not control.',
    ],
  },
  {
    heading: 'Children',
    body: [
      'This site is not directed at children under 13, and I do not knowingly collect personal information from children.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'I may update this policy from time to time. The date at the top of this page shows when it was last changed.',
    ],
  },
  {
    heading: 'Contact',
    body: [
      `You can reach me through the social profiles linked in the footer of this site, including ${socials.map((s) => s.label).join(', ')}.`,
    ],
  },
]

export default function Privacy() {
  return <LegalPage pageKey="privacy" title="Privacy policy" updated="16 December 2026" sections={sections} />
}
