'use client';

import { Card, CardContent } from '@/components/ui';
import { ScoreRing } from '@/components/ui';
import { CATEGORIES, Category } from '@/lib/framework';
import { useLang } from '@/components/layout/LangProvider';
import { CATEGORIES_DE } from '@/lib/i18n/de-framework';

interface ScoreCardProps {
  category: Category;
  score: number;
}

export function ScoreCard({ category, score }: ScoreCardProps) {
  const lang = useLang();
  const { color } = CATEGORIES[category];
  const { name, description } = lang === 'de' ? CATEGORIES_DE[category] : CATEGORIES[category];

  const colorClasses = {
    blue: 'border-blue-500/30',
    purple: 'border-purple-500/30',
    green: 'border-yellow-500/30',
  };

  return (
    <Card className={`${colorClasses[color]} hover:border-opacity-50 transition-colors`}>
      <CardContent className="flex flex-col items-center text-center">
        <ScoreRing score={score} size="md" showLabel={false} lang={lang} />
        <h3 className="mt-4 font-semibold text-white">{name}</h3>
        <p className="mt-1 text-sm text-white/50">{description}</p>
      </CardContent>
    </Card>
  );
}
