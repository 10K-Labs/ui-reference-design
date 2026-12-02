import { Button } from './components/Button';

/** Fieldnotes: a field journal for birdwatchers. Log sightings offline, map them, share a season's list. */
export default function App() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-display text-2xl">Fieldnotes</span>
        <Button variant="quiet">Sign in</Button>
      </header>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="font-display text-6xl leading-[1.05] tracking-tight">Every bird you&rsquo;ve seen, in one notebook.</h1>
        <p className="mt-6 max-w-xl text-lg text-ink/70">Log a sighting in two taps, even with no signal. Fieldnotes maps your season and keeps your life list.</p>
        <Button className="mt-8">Start your notebook</Button>
      </section>
    </main>
  );
}
