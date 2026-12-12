import { PageTransition } from '@/components/motion/primitives';

// `template` remonta a cada navegação, disparando a transição de entrada.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
