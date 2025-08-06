'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { type ReactNode } from 'react';

const resources = [
  { name: 'Crisis Text Line', contact: 'Text HOME to 741741', description: '24/7, free, confidential crisis support via text.'},
  { name: 'The National Suicide Prevention Lifeline', contact: 'Call or text 988', description: '24/7, free, and confidential support for people in distress.'},
  { name: 'The Trevor Project', contact: 'Call 1-866-488-7386 or text START to 678-678', description: 'Support for LGBTQ young people in crisis, 24/7.' },
  { name: 'NAMI (National Alliance on Mental Illness)', contact: 'Call 1-800-950-NAMI (6264)', description: 'Information, referrals, and support for people living with mental illness, their family members, and caregivers.'},
]

export function ResourcesDialog({ children }: { children: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Mental Health Resources</DialogTitle>
          <DialogDescription>
            If you are in a crisis or any other person may be in danger, please use these resources to get help immediately.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <p className='text-sm text-destructive font-semibold text-center p-3 bg-destructive/10 rounded-lg'>
            This chatbot is not a substitute for professional mental health advice.
            </p>
           <div className="space-y-4">
            {resources.map((resource) => (
                <div key={resource.name} className="p-3 bg-secondary/50 rounded-lg">
                    <p className="font-semibold text-secondary-foreground">{resource.name}</p>
                    <p className="font-bold text-primary">{resource.contact}</p>
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                </div>
            ))}
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
