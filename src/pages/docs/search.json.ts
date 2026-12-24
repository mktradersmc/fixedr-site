// Search index of the docs, one file per language, loaded on the first use of the search field.
import { searchIndex } from '../../docs';
export const GET = () => new Response(JSON.stringify(searchIndex('en')), { headers: { 'content-type': 'application/json' } });
