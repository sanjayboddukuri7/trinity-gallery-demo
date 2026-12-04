import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { MODELS as LIST, photoUrl } from './models';
import { getModel } from './models';
import { useRoute } from './shared';
import { Home } from './Home';
import { Studio } from './Studio';

function Pages() {
  const route = useRoute();
  const model = route ? getModel(route) : undefined;
  return model ? <Studio key={model.slug} model={model} /> : <Home />;
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="gallery" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.studio, kind: m.kind, image: photoUrl(m.photos[m.hero.slides[0]].id, 600) })) : []} />
    </>
  );
}
