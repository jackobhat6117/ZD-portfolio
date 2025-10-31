import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Privacy Policy | Zewotir Desalegn Alemu",
  description: "Privacy policy for Zewotir Desalegn Alemu website",
}

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader title="Privacy Policy" />

      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Overview</h2>
            <p className="text-foreground/70 leading-relaxed">
              This Privacy Policy describes how I collect, use, and share information about you when you visit my
              website.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Information I Collect</h2>
            <p className="text-foreground/70 leading-relaxed mb-3">I may collect information you provide directly:</p>
            <ul className="space-y-2 text-foreground/70">
              <li>Name, email address, phone number through contact forms</li>
              <li>Any additional information you choose to include in messages</li>
              <li>Comments or feedback on blog posts</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Automatic Information Collection</h2>
            <p className="text-foreground/70 leading-relaxed">
              I use analytics tools to automatically collect information about how you interact with the site, including
              IP address, browser type, pages visited, and time spent.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">How I Use Information</h2>
            <ul className="space-y-2 text-foreground/70">
              <li>To respond to your inquiries and messages</li>
              <li>To improve website functionality and user experience</li>
              <li>To send newsletters (if you've opted in)</li>
              <li>To comply with legal obligations</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Contact</h2>
            <p className="text-foreground/70 leading-relaxed">
              If you have questions about this Privacy Policy, please contact me at hello@zewotir.com
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
