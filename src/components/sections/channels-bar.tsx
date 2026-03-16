import { CHANNELS } from "@/lib/constants";
import { MessageSquare, Send, MessageCircle, Phone } from "lucide-react";

const CHANNEL_ICONS: Record<string, React.ReactNode> = {
  WhatsApp: <MessageSquare className="h-5 w-5" />,
  Messenger: <MessageCircle className="h-5 w-5" />,
  Telegram: <Send className="h-5 w-5" />,
  SMS: <Phone className="h-5 w-5" />,
};

export function ChannelsBar() {
  return (
    <section className="border-y bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Alfred r\u00e9pond l\u00e0 o\u00f9 sont vos voyageurs
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CHANNELS.map((channel) => (
            <div
              key={channel.name}
              className="flex flex-col items-center gap-3 rounded-xl border bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full text-white ${channel.color}`}
              >
                {CHANNEL_ICONS[channel.name]}
              </div>
              <span className="font-semibold text-foreground">{channel.name}</span>
              <span className="text-xs text-muted-foreground">{channel.features}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
