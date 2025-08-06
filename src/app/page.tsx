'use client';

import type { Message } from '@/lib/types';
import { getAiResponse, getInitialQuestion } from '@/app/actions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Bot, HeartHandshake, Lightbulb, Send, User } from 'lucide-react';
import React, { useEffect, useRef, useState, useTransition } from 'react';
import { ResourcesDialog } from '@/components/resources-dialog';
import { Logo } from '@/components/logo';

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    startTransition(async () => {
      const initialMessage = await getInitialQuestion();
      setMessages([initialMessage]);
    });
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    // Auto-resize textarea
    e.target.style.height = 'auto';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const newUserMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim(),
    };
    const newMessages = [...messages, newUserMessage];
    setMessages(newMessages);
    setInput('');
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }


    startTransition(async () => {
      const result = await getAiResponse(newMessages);
      if (result.success && result.responses) {
        setMessages((prev) => [...prev, ...result.responses]);
      } else {
        const errorMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: 'Sorry, I had a little trouble connecting. Could you please try again?',
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    });
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <header className="flex items-center justify-between p-4 border-b shrink-0 bg-card/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Logo className="w-8 h-8" />
          <h1 className="text-xl font-bold font-headline text-foreground">
            Mindful AI
          </h1>
        </div>
        <ResourcesDialog>
          <Button variant="ghost" size="sm">
            <HeartHandshake className="mr-2" />
            Resources
          </Button>
        </ResourcesDialog>
      </header>

      <ScrollArea className="flex-grow" ref={scrollAreaRef}>
        <div className="p-4 md:p-6 space-y-6">
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                'flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500',
                m.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {m.role === 'assistant' && (
                <Avatar className="w-8 h-8 border">
                  <AvatarFallback>
                    <Bot />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md p-3 rounded-2xl shadow-sm',
                  m.role === 'user'
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : 'bg-card text-card-foreground rounded-bl-none',
                  m.isTip && 'bg-accent/50 border border-accent rounded-2xl'
                )}
              >
                {m.isTip && (
                  <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-accent-foreground">
                    <Lightbulb className="w-4 h-4" />
                    <span>Wellness Tip</span>
                  </div>
                )}
                <p className="whitespace-pre-wrap">{m.content}</p>
              </div>
               {m.role === 'user' && (
                <Avatar className="w-8 h-8 border">
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isPending && (
             <div className="flex items-start gap-3 justify-start animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Avatar className="w-8 h-8 border">
                    <AvatarFallback><Bot /></AvatarFallback>
                </Avatar>
                 <div className="bg-card text-card-foreground p-3 rounded-2xl rounded-bl-none shadow-sm">
                    <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse"></span>
                        <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse animation-delay-200"></span>
                        <span className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse animation-delay-400"></span>
                    </div>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <footer className="p-4 border-t bg-card/80 backdrop-blur-sm shrink-0">
        <form
          onSubmit={handleSubmit}
          className="flex items-start max-w-2xl mx-auto gap-2"
        >
          <Textarea
            ref={inputRef}
            value={input}
            onChange={handleInputChange}
            placeholder="Type your message..."
            className="flex-grow resize-none max-h-32 min-h-[40px] rounded-2xl"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as any);
              }
            }}
            disabled={isPending}
            aria-label="Chat input"
          />
          <Button type="submit" size="icon" disabled={isPending || !input.trim()} aria-label="Send message">
            <Send />
          </Button>
        </form>
         <p className="text-xs text-center text-muted-foreground mt-2 max-w-2xl mx-auto">
            Disclaimer: This chatbot is not a substitute for professional mental health advice.
          </p>
      </footer>
    </div>
  );
}
