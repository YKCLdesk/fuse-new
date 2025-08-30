'use client';  // חובה ב-Next.js לקוד צד-לקוח

import React, { useEffect, useState } from 'react';

const DepartmentsDisplay = () => {
  const [departments, setDepartments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await fetch('http://localhost:8055/items/Departments?fields=DepartmentName&limit=10', {
          method: 'GET',
          headers: {
						Authorization: 'YHWul0Yn7cuPmWNh1hojFiajES1X6lyk', // החלף בטוקן האדמין שלך
            'Content-Type': 'application/json',
						'Accept-Charset': 'utf-8'
          },
        });

        if (!response.ok) {
          throw new Error(`שגיאה: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        setDepartments(data.data || []);  // data.data הוא המערך מ-Directus
      } catch (err) {
        setError((err as Error).message || 'שגיאה בקריאת נתונים');
      } finally {
        setLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  if (loading) return <div>טוען...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1>רשימת מחלקות מ-Directus</h1>
      <ul>
        {departments.map((dept, index) => (
          <li key={index}>{dept.DepartmentName}</li>
        ))}
      </ul>
    </div>
  );
};

export default DepartmentsDisplay;