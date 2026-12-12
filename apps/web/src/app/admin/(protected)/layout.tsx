import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE_NAME, verifySession } from '@/lib/auth/session';
import { Sidebar } from '@/components/admin/Sidebar';
import { MotionProvider } from '@/components/motion/MotionProvider';

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  // Defense in depth: middleware.ts already guards /admin/**, this re-checks
  // server-side so a Server Component never renders without a valid session.
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySession(token);
  if (!session) redirect('/admin/login');

  return (
    <MotionProvider>
      <div className="ci-app">
        <Sidebar userEmail={session.email} userRole={session.role} />
        <div className="ci-app-main">
          <div className="ci-page">{children}</div>
        </div>
      </div>
    </MotionProvider>
  );
}
