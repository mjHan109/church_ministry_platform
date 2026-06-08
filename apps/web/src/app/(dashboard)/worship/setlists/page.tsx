import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { apiFetch } from '@/lib/api/client';
import { getAccessToken } from '@/lib/auth/session';
import { t } from '@/lib/i18n/messages';

type SetlistItem = {
  id: string;
  orderIndex: number;
  song: { id: string; title: string; key: string | null; artist: string | null };
};

type SetlistDetail = {
  id: string;
  serviceDate: string;
  status: string;
  items: SetlistItem[];
};

type SetlistList = {
  data: Array<{ id: string; serviceDate: string; status: string }>;
};

export default async function WorshipSetlistsPage() {
  const token = getAccessToken();
  if (!token) {
    redirect('/login');
  }

  let setlist: SetlistDetail | null = null;
  let error: string | null = null;

  try {
    const list = await apiFetch<SetlistList>('/worship/setlists', { token });
    const first = list.data[0];
    if (first) {
      setlist = await apiFetch<SetlistDetail>(`/worship/setlists/${first.id}`, {
        token,
      });
    }
  } catch (e) {
    error = e instanceof Error ? e.message : 'API 오류';
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <p className="text-destructive">{error}</p>
        <Link href="/login" className={cn(buttonVariants({ variant: 'outline' }))}>
          로그인
        </Link>
      </div>
    );
  }

  if (!setlist) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <p className="text-muted-foreground">셋리스트가 없습니다.</p>
        <Link href="/dashboard" className={cn(buttonVariants())}>
          대시보드
        </Link>
      </div>
    );
  }

  const serviceDate = setlist.serviceDate.slice(0, 10);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {t('ko', 'worship.setlists.title')}
          </h1>
          <p className="text-sm text-muted-foreground">
            {serviceDate} · 주일 예배
          </p>
        </div>
        <Badge>{setlist.status}</Badge>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">곡 목록</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {setlist.items.map((item, index) => (
            <div
              key={item.id}
              className="flex min-h-11 items-center justify-between rounded-lg border px-3 py-2"
            >
              <div>
                <p className="font-medium">{item.song.title}</p>
                <p className="text-xs text-muted-foreground">
                  Key {item.song.key ?? '-'}
                  {item.song.artist ? ` · ${item.song.artist}` : ''}
                </p>
              </div>
              <span className="text-sm text-muted-foreground">{index + 1}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="fixed inset-x-0 bottom-20 z-30 border-t bg-background p-4 lg:static lg:border-0 lg:p-0">
        <div className="mx-auto flex max-w-2xl flex-col gap-2 sm:flex-row">
          <span className={cn(buttonVariants(), 'min-h-11 flex-1 text-center')}>
            {t('ko', 'worship.setlists.addSong')}
          </span>
          <span
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'min-h-11 flex-1 text-center',
            )}
          >
            {t('ko', 'worship.setlists.rehearsal')}
          </span>
        </div>
      </div>
    </div>
  );
}
