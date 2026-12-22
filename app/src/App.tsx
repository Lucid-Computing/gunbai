import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { Wordmark } from './brand/Wordmark';
import { MARKETS, type Market } from './demo/markets';
import { Bout } from './pages/Bout';
import { Brand } from './pages/Brand';
import { Markets } from './pages/Markets';

const subscribe = (listener: () => void) => {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
};
const useRoute = () => useSyncExternalStore(subscribe, () => window.location.hash.replace(/^#/, '') || '/');

export function App() {
  const route = useRoute();
  const [markets, setMarkets] = useState(MARKETS);
  const [round, setRound] = useState(0);
  const update = useCallback((next: Market) => setMarkets((all) => all.map((m) => (m.id === next.id ? next : m))), []);
  const bout = markets.find((m) => route.replace(/\/cheat$/, '') === `/bout/${m.id}`);

  const cheat = route.endsWith('/cheat');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (cheat) document.getElementById('choose')?.scrollIntoView();
    document.title = bout ? `${bout.question} | Gunbai` : route === '/brand' ? 'Brand kit | Gunbai' : 'Gunbai: a prediction market with a verified LLM judge';
    // The title follows the route, not each change to the bout.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route]);

  const reset = () => {
    setMarkets(MARKETS);
    setRound((n) => n + 1);
  };

  return (
    <>
      <div className="demo-bar">
        <p>Demo with made-up markets. Nothing here is verified by proof.</p>
        <button className="link" onClick={reset}>Reset the demo</button>
      </div>
      <header className="top">
        <a className="home" href="#/"><Wordmark /></a>
        <nav aria-label="Main">
          <a href="#/" aria-current={route === '/' ? 'page' : undefined}>Bouts</a>
          <a href="#/brand" aria-current={route === '/brand' ? 'page' : undefined}>Brand kit</a>
          <a href="https://github.com/Lucid-Computing/gunbai">Source</a>
        </nav>
      </header>
      {bout ? (
        <Bout key={`${route}${round}`} market={bout} update={update} cheat={cheat} />
      ) : route === '/brand' ? (
        <Brand />
      ) : route === '/' ? (
        <Markets key={round} markets={markets} update={update} />
      ) : (
        <main className="question lost">
          <h1>No bout at this address</h1>
          <p>It may have been removed when the demo changed.</p>
          <a className="button primary" href="#/">See all bouts</a>
        </main>
      )}
      <footer>
        <p className="motto">The fan points only for a proof.</p>
        <p>
          Gunbai (<span lang="ja">軍配</span>) is the fan a sumo referee points at the winner of a bout. This is a testnet
          proof of concept: no real money, no audit, and no market deployed yet.
        </p>
      </footer>
    </>
  );
}
