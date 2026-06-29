import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function useAuth() {
  const [token, setToken] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const savedToken = localStorage.getItem('erp-token');
    if (!savedToken) {
      router.replace('/auth/login');
      return;
    }

    setToken(savedToken);
  }, [router]);

  return token;
}
