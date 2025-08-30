import { createDirectus, rest, readItems, authentication } from '@directus/sdk';

const token = process.env.NEXT_PUBLIC_DIRECTUS_API_TOKEN || '';
console.log('Token value:', token); // הוספת לוג לבדיקת הערך

const client = createDirectus('http://localhost:8055')
  .with(rest())
  .with(authentication('json', { staticToken: token }));

export async function getCollectionItems(collection: string) {
  try {
    const data = await client.request(readItems(collection));
    return data;
  } catch (error) {
    throw new Error(`Failed to fetch from Directus: ${error.message}`);
  }
}