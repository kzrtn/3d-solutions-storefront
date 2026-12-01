import { getCollection } from 'astro:content';
import { SITE } from '../config';

const priceFormatter = new Intl.NumberFormat(SITE.locale, {
  style: 'currency',
  currency: SITE.currency,
});

const dateFormatter = new Intl.DateTimeFormat(SITE.locale, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export const formatPrice = (value: number) => priceFormatter.format(value);
export const formatDate = (date: Date) => dateFormatter.format(date);

/** All products, sorted by `order`, then name. */
export async function getProducts() {
  const products = await getCollection('products');
  return products.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

/** All reviews, newest first. */
export async function getReviews() {
  const reviews = await getCollection('reviews');
  return reviews.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function averageRating(ratings: number[]) {
  if (!ratings.length) return 0;
  return Math.round((ratings.reduce((sum, r) => sum + r, 0) / ratings.length) * 10) / 10;
}

