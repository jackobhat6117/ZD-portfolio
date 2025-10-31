import { PageHeader } from "@/components/page-header"
import { BlogPostClient } from "./BlogPostClient"

const blogPosts: Record<
  string,
  {
    title: string
    excerpt: string
    category: string
    date: string
    readTime: string
    content: string
  }
> = {
  "power-of-authentic-storytelling": {
    title: "The Power of Authentic Storytelling in PR",
    excerpt:
      "In a world saturated with messaging, authenticity has become the ultimate currency. Discover how genuine narratives can transform your brand and build lasting connections with your audience.",
    category: "PR Strategy",
    date: "October 15, 2024",
    readTime: "5 min read",
    content: `In the modern age of communication, authenticity isn't just a nice-to-have—it's essential. When audiences consume content across countless platforms, they can sense when a message is genuine versus manufactured.

Throughout my career in PR and media, I've learned that the most powerful stories are those rooted in truth. When you communicate from a place of genuine value, purpose, and belief, that resonates. People connect with people, not with polished facades.

The challenge is that authenticity requires vulnerability. It means showing the journey, not just the destination. It means acknowledging challenges and celebrating wins with equal sincerity.

Whether you're launching a personal brand or managing corporate communications, remember this: your audience would rather hear an honest story told with imperfect delivery than a perfectly polished lie. Authenticity builds trust. And trust builds everything else.

This principle has guided my work across all disciplines—from PR strategy to voice-over narration. It's what separates memorable communication from forgettable messaging.`,
  },
  "mastering-the-art-of-public-speaking": {
    title: "Mastering the Art of Public Speaking",
    excerpt:
      "Public speaking is a skill that can be learned and mastered. From stage presence to managing anxiety, here's what I've discovered through years of hosting and presenting.",
    category: "Communication",
    date: "October 8, 2024",
    readTime: "6 min read",
    content: `Public speaking has been central to my career—from hosting events to presenting media commentary. And I'll be honest: it didn't come naturally. It's a skill I've cultivated through practice, failure, and intentional improvement.

Here's what I've learned works:

Know Your Material: You can't fake expertise. When you know your content deeply, confidence follows naturally.

Embrace Your Unique Voice: Don't try to be someone else. Audiences respond to authenticity. Your quirks, your accent, your perspective—that's your superpower.

Connect, Don't Perform: The goal isn't to impress people with perfect delivery. It's to communicate your message and build genuine connection with your audience.

Practice Active Listening: The best speakers are great listeners. Pay attention to your audience's energy and respond accordingly.

Manage the Nervous Energy: Nervousness is natural. I still get butterflies before big events. Channel that energy into passion for your message.

The beautiful thing about public speaking is that it's a skill available to anyone willing to invest in it. Every time you speak, you get better.

My advice: start where you are. Give a toast at dinner. Speak up in meetings. Present to small groups. Build from there.`,
  },
  "voice-over-industry-insights": {
    title: "What I've Learned from Voice-Over Work",
    excerpt:
      "Voice-over is more than just reading scripts. It's about bringing emotion, intention, and authenticity to every word you speak.",
    category: "Voice-Over",
    date: "September 30, 2024",
    readTime: "4 min read",
    content: `When I first started voice-over work, I thought it was simply about having a good voice. I was wrong. A good voice is necessary, but it's far from sufficient.

Voice-over is about nuance. It's about understanding the emotion of a scene and delivering words that land those feelings home. It's about recognizing that a whisper can be more powerful than a shout, and that silence can be golden.

Through hundreds of projects—from commercials to documentaries—I've learned to listen differently. To hear the story beneath the script. To understand that every inflection, every pause, every emphasis matters.

The technical side is important too. Microphone technique, audio quality, consistency—these matter. But the artistry is in the interpretation. It's in making words come alive.

What excites me most about voice-over work is its accessibility. Your voice is unique. The way you deliver a line is distinctly yours. In an industry that often values homogeneity, that individuality is valuable.

If you're considering voice-over work, my advice is simple: start learning. Study great narration. Practice reading scripts out loud. Invest in decent equipment. And most importantly, understand that your authentic voice is your biggest asset.`,
  },
  "navigating-media-landscape": {
    title: "Navigating the Modern Media Landscape",
    excerpt:
      "The media industry is evolving faster than ever. Here's how creators and communicators can stay relevant and build meaningful impact.",
    category: "Media Commentary",
    date: "September 22, 2024",
    readTime: "7 min read",
    content: `The media landscape has transformed dramatically over the past decade. Traditional media is no longer the sole arbiter of information and entertainment. Social platforms, independent creators, and alternative media have disrupted everything.

For professional communicators, this presents both challenge and opportunity. The rules have changed. The gatekeepers are fewer. And the ability to connect directly with audiences has never been greater.

What hasn't changed is the fundamental principle: quality content wins. Whether it's traditional broadcast or a TikTok video, substance matters. Authenticity matters. Value matters.

The professionals who thrive in this landscape are those who are adaptable. They understand that a message needs to be tailored for its platform. A LinkedIn article looks different from a YouTube script, which looks different from a tweet. But the core value should be consistent.

I've also learned that specialization is valuable. In a sea of generalists, becoming known for something specific creates opportunity. Whether it's your unique perspective, your expertise, or your particular storytelling style—finding your niche makes you memorable.

The future of media belongs to creators and communicators who can blend professionalism with authenticity, who can master multiple platforms, and who genuinely care about serving their audience. That's the path I'm committed to.`,
  },
  "building-personal-brand": {
    title: "Building an Authentic Personal Brand",
    excerpt:
      "Your personal brand is more than a logo and social media presence. It's a reflection of your values, expertise, and the unique value you bring.",
    category: "Personal Branding",
    date: "September 15, 2024",
    readTime: "6 min read",
    content: `Personal branding is a topic I see discussed constantly, often in ways that feel superficial. "Build your personal brand!" "Grow your audience!" "Go viral!"

But real personal branding is simpler and deeper than that. It's about being clear on who you are, what you stand for, and what value you create. Everything else flows from that.

When I think about my personal brand, it's not about being "famous" or having the most followers. It's about being known as someone who brings strategic thinking to communication challenges, who delivers authentic storytelling, and who genuinely cares about the impact of the message.

Here's what I believe makes for authentic personal branding:

Clarity: You must be clear on your values and expertise. If you're trying to be everything to everyone, you'll resonate with no one.

Consistency: Your messaging, your quality, your values should be consistent across platforms and over time.

Value First: Always ask: "What value am I providing?" Whether it's entertainment, education, inspiration, or insight—make sure it's there.

Authenticity: Let your genuine personality shine through. The "perfect" personal brand that doesn't feel real won't connect.

Community: Build relationships, not just audiences. Engage with people, respond to comments, create dialogue.

Building an authentic personal brand takes time. But it's worth the investment because it becomes a foundation for everything you do professionally.`,
  },
  "crisis-communication-lessons": {
    title: "Crisis Communication: Lessons from the Field",
    excerpt:
      "When things go wrong, communication strategy becomes critical. Here's what I've learned about managing challenging situations effectively.",
    category: "PR Strategy",
    date: "September 8, 2024",
    readTime: "5 min read",
    content: `Crisis communication is not something you want to deal with, but it's something every public figure and brand should be prepared for. I've learned this through direct experience managing challenging situations for clients.

The first lesson is simple: have a plan before you need it. The worst time to figure out your response strategy is when you're in crisis mode. You're emotional, reactive, and time-pressed. Pre-planning is essential.

Second: transparency builds trust. When things go wrong, people want honesty. They can sense evasion and spin. A genuine acknowledgment of the problem, coupled with a clear plan for resolution, can actually strengthen trust.

Third: speed matters, but accuracy matters more. In the age of social media, there's pressure to respond immediately. Resist that pressure if it means giving inaccurate information. A thoughtful response that takes time is better than a rushed response you'll regret.

Fourth: protect your core values. In crisis, some people abandon their principles to appease critics. Don't do that. Stand firm on what you believe while remaining respectful.

Fifth: learn from it. Crisis is an opportunity to improve. After you've weathered the storm, analyze what went wrong, what worked in your response, and how you'll do better.

Crisis communication is about leadership. How you handle adversity says a lot about who you are.`,
  },
}

export function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = params
  const post = blogPosts[slug]

  return {
    title: `${post?.title} | Zewotir Desalegn Alemu`,
    description: post?.excerpt,
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const post = blogPosts[slug]

  if (!post) {
    return (
      <main>
        <PageHeader title="Article Not Found" />
      </main>
    )
  }

  return <BlogPostClient post={post} />
}
