import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft } from 'lucide-react';
import { FormEventHandler } from 'react';

interface Club {
  id: number;
  name: string;
  slug: string;
}

interface News {
  id: number;
  title: string;
  content: string;
  image_path: string | null;
}

interface Props {
  club: Club;
  news: News;
}

export default function NewsEdit({ club, news }: Props) {
  const { data, setData, put, processing, errors } = useForm({
    title: news.title,
    content: news.content,
    image: null as File | null,
  });

  const handleSubmit: FormEventHandler = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('content', data.content);
    if (data.image) {
      formData.append('image', data.image);
    }
    formData.append('_method', 'PUT');

    put(`/news/${news.id}`, {
      forceFormData: true,
    });
  };

  return (
    <>
      <Head title="Редактировать новость" />

      <div className="max-w-2xl">
        <Link href="/news" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Вернуться к новостям
        </Link>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Редактировать новость</h1>
            <p className="text-muted-foreground mt-2">{club.name}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="title">Заголовок</Label>
              <Input
                id="title"
                type="text"
                value={data.title}
                onChange={(e) => setData('title', e.currentTarget.value)}
                placeholder="Введите заголовок новости"
                className="mt-2"
              />
              {errors.title && <p className="text-destructive text-sm mt-2">{errors.title}</p>}
            </div>

            <div>
              <Label htmlFor="content">Содержание</Label>
              <Textarea
                value={data.content}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setData('content', e.currentTarget.value)}
                placeholder="Введите содержание новости"
                className="mt-2 min-h-48"
              />
              {errors.content && <p className="text-destructive text-sm mt-2">{errors.content}</p>}
            </div>

            <div>
              <Label htmlFor="image">Изображение</Label>
              {news.image_path && (
                <div className="mt-2 mb-4">
                  <img
                    src={`/storage/${news.image_path}`}
                    alt={news.title}
                    className="max-h-32 rounded-md"
                  />
                </div>
              )}
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={(e) => setData('image', e.currentTarget.files?.[0] || null)}
                className="mt-2"
              />
              {errors.image && <p className="text-destructive text-sm mt-2">{errors.image}</p>}
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={processing}>
                {processing ? 'Сохранение...' : 'Сохранить'}
              </Button>
              <Link href="/news">
                <Button type="button" variant="outline">
                  Отмена
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
