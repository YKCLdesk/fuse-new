import { createDirectus, rest, staticToken } from '@directus/sdk';

const BACKEND_URL = 'http://localhost:8055/';  // כתובת Directus שלך

export const client = createDirectus(BACKEND_URL)
  .with(staticToken('Gg9MSKr0g_qmt2HcNoe1brTS6Oszezzr'))  // הטוקן שלך
  .with(rest());  // זה מוסיף את items() ופונקציות API אחרות
