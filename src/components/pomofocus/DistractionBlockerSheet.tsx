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
          title: '성공!',
          description: result.message,
        });
        onClose();
      } else {
        toast({
          variant: 'destructive',
          title: '오류',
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
            <SheetTitle>방해 요소 차단기</SheetTitle>
            <SheetDescription>
              집중 세션 동안 방해되는 웹사이트와 앱을 차단하세요. 다음 {durationMinutes}분 작업 세션 동안 활성화됩니다.
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-4 py-4">
            <input type="hidden" name="durationMinutes" value={durationMinutes} />
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="distractingWebsites">차단할 웹사이트</Label>
              <Textarea
                id="distractingWebsites"
                name="distractingWebsites"
                placeholder="예: youtube.com, twitter.com, reddit.com"
                className="min-h-[100px]"
                disabled={isPending}
              />
              <p className="text-sm text-muted-foreground">
                웹사이트를 쉼표로 구분하여 입력하세요.
              </p>
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="distractingApps">차단할 애플리케이션</Label>
              <Textarea
                id="distractingApps"
                name="distractingApps"
                placeholder="예: Slack, Discord, Mail"
                className="min-h-[100px]"
                disabled={isPending}
              />
               <p className="text-sm text-muted-foreground">
                애플리케이션 이름을 쉼표로 구분하여 입력하세요.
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
              {isPending ? '차단 중...' : `${durationMinutes}분 동안 차단`}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
