import LegalPage from '../components/legal-page'
import { site, socials } from '../lib/site'

const sections = [
  {
    heading: 'Using this site',
    body: [
      `${site.url} is the personal website of ${site.name}. By using it, you agree to these terms. If you do not agree, please do not use the site.`,
    ],
  },
  {
    heading: 'Content and ownership',
    body: [
      'The text, photos and design on this site belong to me unless stated otherwise. You may link to any page. Please ask before copying or republishing the content.',
      'Product names, logos and trademarks shown here belong to their respective owners.',
    ],
  },
  {
    heading: 'Acceptable use',
    body: [
      'Do not use this site in any way that breaks the law, disrupts it, or attempts to gain unauthorised access to it or the systems behind it.',
    ],
  },
  {
    heading: 'Links to other sites',
    body: [
      'This site links to other websites, including sister sites on the therama.dev domain and third-party services. Third-party sites have their own terms, and I am not responsible for their content.',
    ],
  },
  {
    heading: 'Advertising',
    body: [
      'This site may display advertisements from third parties such as Google AdSense. An advertisement is not an endorsement of the product or service shown.',
    ],
  },
  {
    heading: 'No warranty and liability',
    body: [
      'The site is provided as is, without any warranty. I try to keep the information accurate, but I do not guarantee that it is complete or up to date. To the extent the law allows, I am not liable for any loss arising from your use of the site.',
    ],
  },
  {
    heading: 'Changes to these terms',
    body: [
      'I may update these terms from time to time. The date at the top of this page shows when they were last changed.',
    ],
  },
  {
    heading: 'Contact',
    body: [
      `You can reach me through the social profiles linked in the footer of this site, including ${socials.map((s) => s.label).join(', ')}.`,
    ],
  },
]

export default function Terms() {
  return <LegalPage pageKey="terms" title="Terms of use" updated="16 December 2026" sections={sections} />
}
