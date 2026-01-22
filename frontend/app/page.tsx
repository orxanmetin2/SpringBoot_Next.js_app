'use client';
import { useEffect, useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://api.cheapdoo.shop';

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const healthRes = await fetch(`${API_URL}/api/health`);
      const healthData = await healthRes.json();
      setHealth(healthData);

      const usersRes = await fetch(`${API_URL}/api/users`);
      const usersData = await usersRes.json();
      setUsers(usersData);
      
      setLoading(false);
    } catch (err) {
      console.error('API Error:', err);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading...</div>
      </div>
    );
  }

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>🚀 Cheapdoo DevOps Project</h1>
      
      <div style={styles.card}>
        <h2>Backend Health Status</h2>
        {health && (
          <div style={styles.health}>
            <p><strong>Status:</strong> <span style={styles.statusUp}>{health.status}</span></p>
            <p><strong>Service:</strong> {health.service}</p>
            <p><strong>Timestamp:</strong> {new Date(health.timestamp).toLocaleString()}</p>
          </div>
        )}
      </div>

      <div style={styles.card}>
        <h2>Users List</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={styles.td}>{user.id}</td>
                <td style={styles.td}>{user.name}</td>
                <td style={styles.td}>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer style={styles.footer}>
        <p>Powered by Kubernetes + ArgoCD + GitLab CI/CD</p>
      </footer>
    </main>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  title: {
    textAlign: 'center' as const,
    color: '#333',
    marginBottom: '2rem',
  },
  card: {
    background: 'white',
    borderRadius: '8px',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  health: {
    padding: '1rem',
    background: '#f5f5f5',
    borderRadius: '4px',
  },
  statusUp: {
    color: '#22c55e',
    fontWeight: 'bold' as const,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    marginTop: '1rem',
  },
  th: {
    padding: '1rem',
    textAlign: 'left' as const,
    borderBottom: '2px solid #e5e7eb',
    background: '#f9fafb',
    fontWeight: 'bold' as const,
  },
  td: {
    padding: '1rem',
    borderBottom: '1px solid #e5e7eb',
  },
  loading: {
    textAlign: 'center' as const,
    fontSize: '1.5rem',
    padding: '4rem',
  },
  footer: {
    textAlign: 'center' as const,
    marginTop: '4rem',
    padding: '2rem',
    color: '#666',
    borderTop: '1px solid #e5e7eb',
  },
};
