'use client';

import { useTransition } from 'react';
import { blockDistractionsAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShieldCheck } from 'lucide-react';

type DistractionBlockerSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  durationMinutes: number;
};

export default function DistractionBlockerSheet({ isOpen, onClose, durationMinutes }: DistractionBlockerSheetProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const result = await blockDistractionsAction(formData);
      if (result.success) {
        toast({
          title: 'Success!',
          description: result.message,
        });
        onClose();
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message,
        });
      }
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-lg w-[90vw]">
        <form action={handleSubmit}>
          <SheetHeader>
            <SheetTitle>Distraction Blocker</SheetTitle>
            <SheetDescription>
              Block distracting websites and apps during your focus session.
              This will be active for your next work session of {durationMinutes} minutes.
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-4 py-4">
            <input type="hidden" name="durationMinutes" value={durationMinutes} />
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="distractingWebsites">Websites to Block</Label>
              <Textarea
                id="distractingWebsites"
                name="distractingWebsites"
                placeholder="e.g., youtube.com, twitter.com, reddit.com"
                className="min-h-[100px]"
                disabled={isPending}
              />
              <p className="text-sm text-muted-foreground">
                Enter websites separated by commas.
              </p>
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="distractingApps">Applications to Block</Label>
              <Textarea
                id="distractingApps"
                name="distractingApps"
                placeholder="e.g., Slack, Discord, Mail"
                className="min-h-[100px]"
                disabled={isPending}
              />
               <p className="text-sm text-muted-foreground">
                Enter application names separated by commas.
              </p>
            </div>
          </div>
          <SheetFooter>
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="mr-2 h-4 w-4" />
              )}
              {isPending ? 'Blocking...' : `Block for ${durationMinutes} min`}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
