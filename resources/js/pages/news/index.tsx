import { Head, Link, router } from '@inertiajs/react';
import { Newspaper, Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Trash2, Edit } from 'lucide-react';
import { useState } from 'react';

interface News {
  id: number;
  title: string;
  content: string;
  image_path: string | null;
  created_at: string;
  updated_at: string;
}

interface Club {
  id: number;
  name: string;
  slug: string;
}

interface Props {
  club: Club;
  news: News[];
}

export default function NewsIndex({ club, news }: Props) {
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const handleDelete = () => {
    if (deleteId) {
      router.delete(`/news/${deleteId}`);
      setDeleteId(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <>
      <Head title="Новости" />

      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Newspaper className="size-5" />
              <div>
                <h1 className="text-lg font-semibold">Новости</h1>
                <p className="text-sm text-muted-foreground">Клуб: {club.name}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button asChild>
                <Link href="/news/create" prefetch>
                  <Plus className="size-4" />
                  Добавить новость
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-4 py-3">Заголовок</TableHead>
                <TableHead className="w-48 px-4 py-3">Содержание</TableHead>
                <TableHead className="w-32 px-4 py-3">Дата создания</TableHead>
                <TableHead className="w-24 px-4 py-3 text-center">Действия</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {news.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="px-4 py-8 text-center text-sm text-muted-foreground">
                    Новостей нет
                  </TableCell>
                </TableRow>
              ) : (
                news.map((item) => (
                  <TableRow key={item.id} className="border-b border-sidebar-border/50 dark:border-sidebar-border/60">
                    <TableCell className="px-4 py-3 font-medium">{item.title}</TableCell>
                    <TableCell className="px-4 py-3 text-sm text-muted-foreground truncate">
                      {item.content.substring(0, 50)}...
                    </TableCell>
                    <TableCell className="px-4 py-3 text-sm">
                      {formatDate(item.created_at)}
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <Link href={`/news/${item.id}/edit`}>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                          onClick={() => setDeleteId(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Удалить новость?</DialogTitle>
            <DialogDescription>
              Это действие нельзя отменить. Новость будет удалена окончательно.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-4 justify-end">
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Отмена
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Удалить
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
