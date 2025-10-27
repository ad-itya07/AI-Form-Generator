// src/app/page.tsx
import { redirect } from 'next/navigation';

export default function HomePage() {
  // This server-side redirect will automatically send
  // the user to the /dashboard route.
  redirect('/dashboard');

  // The content below will not be rendered, but it's good
  // practice to have a return statement.
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-2xl font-bold">AI Form Generator</h1>
      <p>Redirecting to your dashboard...</p>
    </main>
  );
}