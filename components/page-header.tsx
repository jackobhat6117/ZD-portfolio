export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <section className="pt-32 pb-16 px-6 border-b border-border">
      <div className="max-w-4xl mx-auto">
        <h1 className="serif-heading mb-4 text-foreground">{title}</h1>
        {description && <p className="text-lg text-muted-foreground leading-relaxed">{description}</p>}
      </div>
    </section>
  )
}
