import { PageHeader } from "@/components/page-header"

export const metadata = {
  title: "Terms of Service | Zewotir Desalegn Alemu",
  description: "Terms of Service for Zewotir Desalegn Alemu website",
}

export default function TermsPage() {
  return (
    <main>
      <PageHeader title="Terms of Service" />

      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Agreement to Terms</h2>
            <p className="text-foreground/70 leading-relaxed">
              By accessing and using this website, you accept and agree to be bound by the terms and provision of this
              agreement.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Use License</h2>
            <p className="text-foreground/70 leading-relaxed mb-3">
              Permission is granted to temporarily download one copy of the materials (information or software) on
              Zewotir Desalegn Alemu's website for personal, non-commercial transitory viewing only.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="space-y-2 text-foreground/70 mt-3">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software</li>
              <li>Remove any copyright or other proprietary notations</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Disclaimer</h2>
            <p className="text-foreground/70 leading-relaxed">
              The materials on Zewotir Desalegn Alemu's website are provided on an 'as is' basis. The site makes no
              warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without
              limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or
              non-infringement of intellectual property or other violation of rights.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Limitations</h2>
            <p className="text-foreground/70 leading-relaxed">
              In no event shall Zewotir Desalegn Alemu or its suppliers be liable for any damages (including, without
              limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or
              inability to use the materials.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Accuracy of Materials</h2>
            <p className="text-foreground/70 leading-relaxed">
              The materials appearing on Zewotir Desalegn Alemu's website could include technical, typographical, or
              photographic errors. I do not warrant that any of the materials on the website are accurate, complete, or
              current.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Links</h2>
            <p className="text-foreground/70 leading-relaxed">
              I have not reviewed all of the sites linked to this website and am not responsible for the contents of any
              such linked site. The inclusion of any link does not imply endorsement by me of the site. Use of any such
              linked website is at the user's own risk.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-lg text-foreground mb-4">Modifications</h2>
            <p className="text-foreground/70 leading-relaxed">
              I may revise these terms of service at any time without notice. By using this website, you are agreeing to
              be bound by the then current version of these terms of service.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
