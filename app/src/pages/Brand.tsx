import { type ReactNode, useState } from 'react';
import { Frog, Hare, Tanuki } from '../brand/Cast';
import { Clouds } from '../brand/Clouds';
import { type FanPose, FanMark, Gunbai } from '../brand/Gunbai';
import { Icon } from '../brand/Icon';
import { Wordmark } from '../brand/Wordmark';

const COLOURS = [
  { name: 'Ai', gloss: 'indigo', hex: '#1b1550', use: 'The night. Header, footer and ground of the bout.', dark: true },
  { name: 'Shu', gloss: 'vermilion', hex: '#f0321e', use: 'East and YES. Never an error.' },
  { name: 'Nando', gloss: 'teal', hex: '#00a88f', use: 'West and NO. Never a success.' },
  { name: 'Momo', gloss: 'pink', hex: '#ff5fa2', use: 'The fan’s cord, evidence, refusals and warnings.' },
  { name: 'Yamabuki', gloss: 'yellow', hex: '#ffc21a', use: 'Light. Only for a check that passed or a bout a proof settled.' },
  { name: 'Washi', gloss: 'unlit paper', hex: '#d6cef7', use: 'Pages, and every lantern before it is lit.' },
  { name: 'Sumi', gloss: 'ink', hex: '#0d0726', use: 'Contours and text on any dye.', dark: true },
];

const POSES: { name: string; text: string; pose: FanPose; lit: number; lean?: number }[] = [
  { name: 'Leans', text: 'The odds favour a side. The fan tips up to 25 degrees and stays dark.', pose: 'rest', lit: 0, lean: -18 },
  { name: 'Lights', text: 'Checks are passing. It stands upright and one panel lights for each.', pose: 'rest', lit: 3 },
  { name: 'Points', text: 'All six passed. It swings to the winner and stays lit.', pose: 'west', lit: 6 },
  { name: 'Refuses', text: 'A check failed. Every panel goes dark and the fan shakes once.', pose: 'refused', lit: 0 },
  { name: 'Stands lit', text: 'The proved verdict is INVALID. It is lit but points to nobody.', pose: 'level', lit: 6 },
];

const CAST_DYES = [
  ['Frog, unlit', '#a5cf98'],
  ['Frog’s back', '#2c8a4e'],
  ['Frog, lit', '#dcf65a'],
  ['Frog’s back, lit', '#58bd33'],
  ['Winner’s cloth', '#6a3fe0'],
  ['Tanuki', '#c98fc0'],
  ['Tanuki’s ears', '#8a5a8f'],
  ['Leaf', '#b9e534'],
];

const FILES = [
  ['fan', 'Fan, unlit'],
  ['fan-lit', 'Fan, lit'],
  ['fan-east', 'Fan, points east'],
  ['fan-west', 'Fan, points west'],
  ['hare', 'Hare'],
  ['hare-lit', 'Hare, lit'],
  ['frog', 'Frog'],
  ['frog-lit', 'Frog, lit'],
  ['tanuki', 'Tanuki'],
  ['mark', 'Mark, for light grounds'],
  ['mark-on-dark', 'Mark, for dark grounds'],
  ['mark-ink', 'Mark, one colour'],
  ['mark-lit', 'Mark, lit'],
  ['wordmark', 'Wordmark, for light grounds'],
  ['wordmark-on-dark', 'Wordmark, for dark grounds'],
  ['wordmark-ink', 'Wordmark, one colour'],
  ['lockup-kanji', 'Wordmark with 軍配'],
  ['app-icon', 'App icon'],
  ['social-card', 'Social card, PNG'],
];

const ext = (file: string) => (file === 'social-card' ? '.png' : '.svg');

function Section({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="kit">
      <div className="kit-head">
        <h2>{title}</h2>
        <p>{intro}</p>
      </div>
      {children}
    </section>
  );
}

export function Brand() {
  const [pose, setPose] = useState(0);
  const now = POSES[pose];
  return (
    <main className="brand">
      <header className="brand-cover">
        <Clouds />
        <h1><Wordmark /></h1>
        <p>The fan points only for a proof.</p>
      </header>
      <div className="paper">
        <div className="wrap">
          <Section
            title="One idea: light means verified"
            intro="Festival floats in northern Japan are paper figures, dyed and inked, then lit from inside. Gunbai works the same way. A market is dyed paper until its proof passes. Only then does anything glow."
          >
            <div className="unlit-lit">
              <figure className="on-ai"><Gunbai lean={-12} /><figcaption>Before the proof</figcaption></figure>
              <figure className="on-ai"><Gunbai lit={6} lean={0} /><figcaption>After it</figcaption></figure>
            </div>
          </Section>

          <Section title="Mark" intro="A gourd-shaped fan split down its spine: East on the left, West on the right, as seen from the front row. It holds at 16 pixels. Leave a clear space of one handle length on every side.">
            <div className="marks">
              <div className="on-paper"><FanMark /></div>
              <div className="on-ai"><FanMark /></div>
              <div className="on-shu mono"><FanMark /></div>
              <div className="on-nando mono"><FanMark /></div>
              <div className="on-lit mono"><FanMark /></div>
              <div className="on-paper sizes"><FanMark /><FanMark /><FanMark /></div>
            </div>
          </Section>

          <Section title="Wordmark" intro="Set in lower case, with the fan as the dot of the i. Use the outlined files, do not retype it. The characters 軍配 may follow it, never replace it.">
            <div className="words">
              <div className="on-ai"><Wordmark /></div>
              <div className="on-shu mono"><Wordmark /></div>
              <div className="on-paper"><img src="/brand/lockup-kanji.svg" alt="Gunbai, followed by 軍配" /></div>
            </div>
          </Section>

          <Section title="Dyes" intro="Seven brand colours, each with one job. The cast has a few dyes of its own. Text on any dye is Sumi. Text on Ai is Washi.">
            <ul className="dyes">
              {COLOURS.map((c) => (
                <li key={c.name} style={{ background: c.hex, color: c.dark ? '#d6cef7' : '#0d0726' }}>
                  <strong>{c.name}</strong>
                  <span>{c.gloss}</span>
                  <code>{c.hex}</code>
                  <p>{c.use}</p>
                </li>
              ))}
            </ul>
            <ul className="cast-dyes" aria-label="Cast dyes">
              {CAST_DYES.map(([name, hex]) => <li key={name}><i style={{ background: hex }} />{name} <code>{hex}</code></li>)}
            </ul>
          </Section>

          <Section title="How the fan moves" intro="The fan is the only thing that announces a result. It has five states and no idle animation.">
            <div className="poses">
              <div className="pose-stage on-ai"><Gunbai key={now.name === 'Refuses' ? 'refuse' : 'fan'} pose={now.pose} lit={now.lit} lean={now.lean} /></div>
              <div className="pose-list" role="group" aria-label="Fan states">
                {POSES.map((p, i) => (
                  <button key={p.name} aria-pressed={i === pose} onClick={() => setPose(i)}>
                    <strong>{p.name}</strong>
                    {p.text}
                  </button>
                ))}
              </div>
            </div>
          </Section>

          <Section title="Cast" intro="Hares and frogs wrestle in Japanese picture scrolls some eight centuries old. Ours are new drawings. They face each other across the ring and never speak.">
            <div className="cast-row">
              <figure className="on-shu"><Hare /><figcaption><strong>Hare</strong> East, YES</figcaption></figure>
              <figure className="on-nando"><Frog /><figcaption><strong>Frog</strong> West, NO</figcaption></figure>
              <figure className="on-momo"><Tanuki /><figcaption><strong>Tanuki</strong> The trickster. Refunds only</figcaption></figure>
            </div>
          </Section>

          <Section title="Type" intro="Dela Gothic One speaks for questions, odds and results. Zen Kaku Gothic New does all the work: labels, buttons, body text. Both are open fonts.">
            <div className="type">
              <p className="specimen">Did rain stop the parade? 62%</p>
              <p className="specimen-body">
                A lit fan shows which verdict the pinned model gave on this evidence. It does not show that the verdict is
                true. Buttons, labels and tables are set in this face, at 500 and 700.
              </p>
            </div>
          </Section>

          <Section title="Voice" intro="Plain and exact, like a ring announcer. Say what the mechanism did, then what it did not show.">
            <div className="voice">
              <ul aria-label="Say">
                <li>The fan points to YES.</li>
                <li>Proof refused at the evidence check.</li>
                <li>Bout called off. Every stake goes back.</li>
              </ul>
              <ul aria-label="Do not say" className="no">
                <li>The truth is proved.</li>
                <li>Win big on Gunbai!</li>
                <li>Oops, something went wrong.</li>
              </ul>
            </div>
          </Section>

          <Section title="Keep it honest, keep it tasteful" intro="Rules that protect the idea.">
            <ul className="rules">
              <li>Nothing glows, and nothing is yellow, unless a check passed or a proof settled it. A demo says it is a demo.</li>
              <li>The fan never points at a side to suggest a bet.</li>
              <li>No rising-sun rays, warriors, imitation brush lettering in Latin script, or stock cherry blossom.</li>
              <li>Japanese words appear when they carry meaning, and they are explained.</li>
              <li>Do not tilt, outline, recolour or add shadows to the wordmark.</li>
            </ul>
          </Section>

          <Section title="Files" intro="SVG, except the social card. All drawn for Gunbai.">
            <ul className="files">
              {FILES.map(([file, label]) => (
                <li key={file}><a href={`/brand/${file}${ext(file)}`} download={`gunbai-${file}${ext(file)}`}><Icon name="download" />{label}</a></li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </main>
  );
}
