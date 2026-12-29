import Link from 'next/link';

export default function TermsPage() {
  const year = new Date().getFullYear();
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">

      <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>

      <div className="space-y-8 text-gray-300">
        <section>
          <h2 className="text-xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing NotSoDeFi.com (&ldquo;the Website&rdquo;), you agree to these Terms of Service. If you do not
            agree, do not use this Website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">2. Nature of Service</h2>
          <p>
            The Website provides educational analysis and commentary on blockchain decentralization. All content
            represents opinions based on publicly available data and our documented methodology. The Website does not
            provide financial, investment, legal, or tax advice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">3. No Warranties</h2>
          <p>
            THE WEBSITE IS PROVIDED &ldquo;AS IS&rdquo; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
            NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, OR
            NON-INFRINGEMENT.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">4. Limitation of Liability</h2>
          <p>
            IN NO EVENT SHALL NOTSODEFI.COM, ITS CONTRIBUTORS, OR OPERATORS BE LIABLE FOR ANY DIRECT, INDIRECT,
            INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE WEBSITE OR RELIANCE ON
            ANY INFORMATION PROVIDED. THIS APPLIES TO THE EXTENT PERMITTED BY LAW; LIABILITY FOR INTENT AND GROSS NEGLIGENCE
            AND FOR INJURY TO LIFE, BODY OR HEALTH REMAINS UNAFFECTED.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">5. User Responsibilities</h2>
          <p className="mb-4">You agree to:</p>
          <ul className="space-y-2 list-disc pl-6">
            <li>Use the Website for lawful purposes only</li>
            <li>Not misrepresent information from this Website</li>
            <li>Conduct your own research before making financial decisions</li>
            <li>Not overload the Website, for example with automated systems</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">6. Intellectual Property</h2>
          <p>
            The methodology, formula, criteria and project analyses are licensed CC BY 4.0 (attribution required, commercial
            use allowed); the code is licensed MIT. Figures taken from third parties are not covered and remain under the terms of
            their source, for example Coin Metrics data (CC BY-NC 4.0, non-commercial). Details are in the repository. The NotSoDeFi name and visual identity are
            not covered. Results you create with your own values in the calculator or with the AI prompt are your own statements, not
            NotSoDeFi ratings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">7. Third-Party Links</h2>
          <p>
            The Website may link to external sources. We are not responsible for the content, accuracy, or practices of
            third-party websites.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">8. Corrections and Disputes</h2>
          <p>
            For correction requests, see our{' '}
            <Link href="/disclaimer" className="text-blue-400 hover:text-blue-300 underline">
              Disclaimer page
            </Link>
            . For legal notices or disputes, please{' '}
            <a
              href="https://github.com/maxim91136/notsodefi/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline"
            >
              open an issue on GitHub
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">9. Modifications</h2>
          <p>
            We reserve the right to modify these Terms at any time. Continued use of the Website constitutes acceptance
            of modified Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">10. Severability</h2>
          <p>
            If any provision of these Terms is found unenforceable, the remaining provisions shall continue in effect.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4">11. Governing Law</h2>
          <p>
            This Website is operated for educational purposes and made available to a global audience. Users are
            responsible for ensuring their use of the Website complies with the laws applicable to them. Where
            mandatory consumer protection laws of your country of residence apply, nothing in these Terms limits
            those rights.
          </p>
        </section>

        <div className="text-center text-gray-500 text-sm pt-8 border-t border-gray-800">
          <p>&copy; {year} NotSoDeFi.com - Educational Analysis - Not Financial Advice</p>
        </div>
      </div>
    </div>
  );
}
