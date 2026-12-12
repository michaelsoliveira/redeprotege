'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.message || 'Não foi possível entrar.');
        return;
      }
      router.push('/admin/dashboard');
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="ci-login-form" onSubmit={onSubmit}>
      {error && <div className="ci-login-error">{error}</div>}
      <div className="ci-field">
        <label className="ci-label" htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          className="ci-input"
          required
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="ci-field">
        <label className="ci-label" htmlFor="password">Senha</label>
        <input
          id="password"
          type="password"
          className="ci-input"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button type="submit" className="ci-btn ci-btn--primary ci-btn--full ci-btn--lg" disabled={loading}>
        {loading ? 'Entrando…' : 'Entrar'}
      </button>
      <p className="ci-login-foot">Acesso restrito à equipe responsável pelo conteúdo da plataforma.</p>
    </form>
  );
}
