'use client';

import { useState, useEffect } from 'react';
import { getCollectionItems } from '@/app/api/directusClient';

export default function TestDirectusPage() {
  const dataSource = 'directus'; // שנה ל-'mock' אם רוצה להחזיר לדמו
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      if (dataSource !== 'directus') return;

      try {
        const items = await getCollectionItems('BankList'); // החלף ב-collection הרלוונטי
        setData(items);
        console.log('Data fetched:', items); // הוספת לוג להצגת נתונים
      } catch (err) {
        setError(err.message);
        console.error('Fetch error:', err.message); // הוספת לוג לשגיאות
      }
    }

    fetchData();
  }, []);

  return (
    <div>
      <h1>Test Directus Page</h1>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {data.length > 0 ? (
        <ul>
          {data.map((item: any) => (
            <li key={item.id}>
              {item.name || item.title || JSON.stringify(item)} // התאם לשדות
            </li>
          ))}
        </ul>
      ) : (
        <p>No data loaded or loading...</p>
      )}
    </div>
  );
}