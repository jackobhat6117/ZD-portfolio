export function SocialLinks() {
  const socials = [
    { label: "LinkedIn", href: "#", icon: "in" },
    { label: "Instagram", href: "#", icon: "ig" },
    { label: "Twitter", href: "#", icon: "tw" },
    { label: "YouTube", href: "#", icon: "yt" },
  ]

  return (
    <div className="flex gap-4">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
          aria-label={social.label}
        >
          <span className="text-sm font-semibold">{social.icon}</span>
        </a>
      ))}
    </div>
  )
}
