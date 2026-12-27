import css from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={css.footer}>
      <p>© 2026 NoteHub. All rights reserved.</p>
      <p>
        Developer:{' '}
        <a href="https://github.com/Oleksandr-Priadka" target="_blank" rel="noopener noreferrer">
          Oleksandr Priadka
        </a>
      </p>
    </footer>
  );
}