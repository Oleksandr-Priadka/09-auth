import Link from 'next/link';
import css from './page.module.css';

const features = [
  { title: 'Organize', text: 'Sort notes by tags: work, personal, meetings, shopping and more.' },
  { title: 'Find', text: 'Search by keyword and get the right note in seconds.' },
  { title: 'Keep private', text: 'Only you can see your notes after signing in.' },
];

export default function Home() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>All your notes in one place</h1>
        <p className={css.description}>
          NoteHub is a simple app for writing, organizing and finding your personal notes.
        </p>
        <Link href="/notes/filter/all" className={css.cta}>
          Open my notes
        </Link>

        <ul className={css.features}>
          {features.map(({ title, text }) => (
            <li key={title} className={css.feature}>
              <h2 className={css.featureTitle}>{title}</h2>
              <p className={css.featureText}>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
