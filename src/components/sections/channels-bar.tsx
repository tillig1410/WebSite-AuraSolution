import { CHANNELS } from "@/lib/constants";
import { MessageSquare, Send, MessageCircle, Phone } from "lucide-react";

type Channel = typeof CHANNELS[number];

const CHANNEL_ICONS: Record<string, React.ReactNode> = {
  WhatsApp: <MessageSquare className="h-5 w-5" />,
  Messenger: <MessageCircle className="h-5 w-5" />,
  Telegram: <Send className="h-5 w-5" />,
  SMS: <Phone className="h-5 w-5" />,
};

export function ChannelsBar() {
  return (
    <section className="relative border-y border-border/40 bg-muted/30 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Actif maintenant sur tous les canaux
          </div>
          <p className="text-center text-sm font-medium text-muted-foreground">
            Alfred répond là où sont vos voyageurs
          </p>
        </div>

        {/* Channels */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CHANNELS.map((channel: Channel) => (
            <div
              key={channel.name}
              className="group relative flex flex-col items-center gap-3 rounded-2xl border border-border/50 bg-background p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-border/80 hover:shadow-md"
            >
              {"badge" in channel && channel.badge && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                  {channel.badge}
                </span>
              )}

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl text-background shadow-sm transition-transform duration-300 group-hover:scale-105 ${channel.color}`}
              >
                {CHANNEL_ICONS[channel.name]}
              </div>

              <span className="text-sm font-semibold text-foreground">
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
