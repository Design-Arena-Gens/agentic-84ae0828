'use client';

import { useState } from 'react';
import TaskForm from '@components/TaskForm';
import TaskList from '@components/TaskList';

export default function HomePage() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <main className="container">
      <header className="header">
        <h1>???????? ??????</h1>
        <p className="subtitle">????????? ?? ?????? ? ???? (?????)</p>
      </header>

      <section className="card">
        <TaskForm onSaved={() => setRefreshKey((k) => k + 1)} />
      </section>

      <section className="card">
        <TaskList key={refreshKey} />
      </section>

      <footer className="footer">
        <small>?? ??? ?????????? ?????????? (Add to Home Screen)</small>
      </footer>
    </main>
  );
}
