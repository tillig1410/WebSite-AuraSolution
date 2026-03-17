import { CHANNELS } from "@/lib/constants";
import { MessageSquare, Send, MessageCircle, Phone } from "lucide-react";

type Channel = typeof CHANNELS[number];

const CHANNEL_ICONS: Record<string, React.ReactNode> = {
  WhatsApp: <MessageSquare className="h-5 w-5" />,
  Messenger: <MessageCircle className="h-5 w-5" />,
  Telegram: <Send className="h-5 w-5" />,
  SMS: <Phone className="h-5 w-5" />,
};

const CHANNEL_GLOWS: Record<string, string> = {
  WhatsApp: "shadow-emerald-500/30 hover:shadow-emerald-500/50",
  Messenger: "shadow-blue-500/30 hover:shadow-blue-500/50",
  Telegram: "shadow-sky-500/30 hover:shadow-sky-500/50",
  SMS: "shadow-amber-500/30 hover:shadow-amber-500/50",
};

export function ChannelsBar() {
  return (
    <section className="relative border-y border-border/40 bg-card/40 py-12 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Actif maintenant
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Alfred répond là où sont vos voyageurs
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CHANNELS.map((channel: Channel) => (
            <div
              key={channel.name}
              className={`group relative flex flex-col items-center gap-3 rounded-2xl border border-border/50 bg-card/60 p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-border ${CHANNEL_GLOWS[channel.name]}`}
            >
              {"badge" in channel && channel.badge && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-semibold text-primary ring-1 ring-primary/20">
                  {channel.badge}
                </span>
              )}
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110 ${channel.color}`}
              >
                {CHANNEL_ICONS[channel.name]}
              </div>
              <span className="font-semibold text-foreground">
                {channel.name}
              </span>
              <span className="text-center text-xs leading-relaxed text-muted-foreground">
                {channel.features}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
