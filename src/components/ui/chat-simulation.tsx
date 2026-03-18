"use client";

import { useState, useEffect, useRef } from "react";
import { Bot, Wifi, Battery, Signal } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  delay: number;
}

const CONVERSATION: Message[] = [
  { id: "1", sender: "user", text: "Bonjour, on vient d'arriver au logement, c'est super ! Par contre, où est rangé le lit parapluie ?", delay: 1000 },
  { id: "2", sender: "bot", text: "Bonjour et bienvenue ! Le lit parapluie se trouve dans le placard de la chambre parentale, sur l'étagère du haut. Vous trouverez également des draps propres juste à côté. Bon séjour ! 🏠", delay: 3500 },
  { id: "3", sender: "user", text: "Trouvé ! Merci beaucoup 🙏. Et quel est le code WiFi svp ?", delay: 6500 },
  { id: "4", sender: "bot", text: "Le réseau s'appelle 'MaisonDuLac_5G' et le mot de passe est 'Vacances2024!'. N'hésitez pas si vous avez d'autres questions. 😊", delay: 10000 },
];

export function ChatSimulation() {
  const [visibleMessages, setVisibleMessages] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = [];
    
    // reset
    setVisibleMessages([]);
    
    CONVERSATION.forEach((msg) => {
      // Show typing indicator before bot messages
      if (msg.sender === "bot") {
        timeouts.push(
          setTimeout(() => setIsTyping(true), msg.delay - 1500)
        );
      }

      timeouts.push(
        setTimeout(() => {
          setIsTyping(false);
          setVisibleMessages((prev) => [...prev, msg.id]);
        }, msg.delay)
      );
    });

    return () => timeouts.forEach(clearTimeout);
  }, []);

  // Auto-scroll logic inside the container only
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [visibleMessages, isTyping]);

  return (
    <div className="relative mx-auto w-full max-w-[320px] aspect-[9/19] h-[580px] rounded-[3rem] border-[8px] border-border/60 bg-background shadow-2xl overflow-hidden ring-4 ring-background/50 isolate">
      {/* Phone Notch */}
      <div className="absolute top-0 inset-x-0 h-6 bg-border/60 rounded-b-3xl w-36 mx-auto z-20" />
      
      {/* Status Bar */}
      <div className="absolute top-0 inset-x-0 h-10 px-6 flex items-center justify-between text-[10px] font-medium text-foreground z-10 bg-background/80 backdrop-blur-md">
        <span>14:30</span>
        <div className="flex items-center gap-1.5">
          <Signal className="w-3 h-3" />
          <Wifi className="w-3 h-3" />
          <Battery className="w-4 h-4" />
        </div>
      </div>

      {/* Chat Header */}
      <div className="absolute top-10 inset-x-0 h-16 bg-card border-b border-border/50 flex items-center px-4 gap-3 z-10 shadow-sm">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15">
          <Bot className="h-5 w-5 text-primary" />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-emerald-500" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Alfred IA</h3>
          <p className="text-[11px] text-emerald-500 font-medium shrink-0 animate-pulse">
            En ligne
          </p>
        </div>
      </div>

      {/* Chat Background Pattern (Subtle) */}
      <div className="absolute inset-0 bg-accent/5 opacity-50 z-0" />

      {/* Messages Area */}
      <div 
        ref={scrollContainerRef}
        className="absolute inset-x-0 top-[104px] bottom-[65px] overflow-y-auto flex flex-col gap-4 z-0 p-4 scroll-smooth scrollbar-hide"
        style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
      >
        {CONVERSATION.map((msg) => (
          <div
            key={msg.id}
            className={`flex max-w-[85%] ${
              msg.sender === "user" ? "self-end" : "self-start"
            } transition-all duration-500 transform ${
              visibleMessages.includes(msg.id)
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-4 scale-95 hidden"
            }`}
          >
            <div
              className={`rounded-2xl px-4 py-2.5 shadow-sm text-[13px] leading-relaxed relative ${
                msg.sender === "user"
                  ? "bg-primary text-primary-foreground rounded-br-sm shadow-primary/20"
                  : "bg-card text-foreground rounded-bl-sm border border-border/40"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
           <div className="flex max-w-[85%] self-start transition-all duration-300">
            <div className="bg-card text-foreground rounded-2xl rounded-bl-sm border border-border/40 px-4 py-3 shadow-sm flex gap-1 items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}

        <div className="h-1 w-full shrink-0" />
      </div>

      {/* Message Input Area */}
      <div className="absolute bottom-0 inset-x-0 p-3 bg-card border-t border-border/50 z-10 flex text-muted-foreground gap-2 items-center">
         <div className="flex-1 rounded-full bg-muted/50 border border-border/50 h-10 px-4 flex items-center text-[13px]">
           Écrire un message...
         </div>
         <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-md shadow-primary/20 cursor-pointer hover:scale-105 transition-transform">
           <Bot className="w-5 h-5" />
         </div>
      </div>
    </div>
  );
}
