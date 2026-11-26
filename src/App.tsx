import { getModel } from './models';
import { useRoute } from './shared';
import { Home } from './Home';
import { Studio } from './Studio';

export default function App() {
  const route = useRoute();
  const model = route ? getModel(route) : undefined;
  return model ? <Studio key={model.slug} model={model} /> : <Home />;
}
