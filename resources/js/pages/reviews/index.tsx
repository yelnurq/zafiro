import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import { Star } from 'lucide-react';

type Club = {
    id: number;
    name: string;
    slug: string;
};

type User = {
    id: number;
    name: string;
};

type Review = {
    id: number;
    rating: number;
    text: string | null;
    user: User;
    created_at: string;
};

type Props = {
    club: Club;
    summary: {
        average_rating: number;
        total_reviews: number;
        rating_distribution: Record<number, number>;
    };
    reviews: Review[];
};

const StarRating = ({ rating }: { rating: number }) => {
    return (
        <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    size={16}
                    className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                />
            ))}
        </div>
    );
};

export default function ReviewsPage({ club, summary, reviews }: Props) {
    return (
        <>
            <Head title="Отзывы" />

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Отзывы о клубе"
                    description={`Отзывы от клиентов клуба ${club.name}`}
                />

                {/* Summary Card */}
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <div className="flex items-center gap-4">
                                <div>
                                    <div className="text-4xl font-bold">{summary.average_rating}</div>
                                    <div className="flex gap-1">
                                        <StarRating rating={Math.round(summary.average_rating)} />
                                    </div>
                                    <div className="mt-2 text-sm text-muted-foreground">
                                        Всего отзывов: {summary.total_reviews}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Rating Distribution */}
                        <div className="space-y-2">
                            {[5, 4, 3, 2, 1].map((rating) => (
                                <div key={rating} className="flex items-center gap-3">
                                    <div className="flex w-12 gap-0.5">
                                        {Array.from({ length: rating }).map((_, i) => (
                                            <Star
                                                key={i}
                                                size={12}
                                                className="fill-yellow-400 text-yellow-400"
                                            />
                                        ))}
                                    </div>
                                    <div className="h-2 flex-1 rounded-full bg-gray-200 dark:bg-gray-700">
                                        <div
                                            className="h-full rounded-full bg-yellow-400"
                                            style={{
                                                width: summary.total_reviews > 0
                                                    ? `${(summary.rating_distribution[rating] / summary.total_reviews) * 100}%`
                                                    : '0%',
                                            }}
                                        />
                                    </div>
                                    <div className="w-12 text-right text-sm">
                                        {summary.rating_distribution[rating]}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Reviews List */}
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h2 className="mb-6 text-lg font-semibold">Все отзывы</h2>
                    {reviews.length === 0 ? (
                        <p className="text-sm text-muted-foreground">Отзывов пока нет.</p>
                    ) : (
                        <div className="space-y-6">
                            {reviews.map((review) => (
                                <div key={review.id} className="border-b border-sidebar-border/50 pb-6 last:border-0">
                                    <div className="mb-2 flex items-start justify-between">
                                        <div>
                                            <div className="font-medium">{review.user.name}</div>
                                            <div className="text-sm text-muted-foreground">
                                                {new Date(review.created_at).toLocaleDateString('ru-RU')}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <StarRating rating={review.rating} />
                                    </div>
                                    {review.text && (
                                        <p className="text-sm text-foreground">{review.text}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

ReviewsPage.layout = {
    breadcrumbs: [
        {
            title: 'Отзывы',
            href: '/reviews',
        },
    ],
};
