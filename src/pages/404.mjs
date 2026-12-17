import { btn, links, pageHero } from '../ui.mjs';

export default {
  slug: '404.html',
  title: 'Page not found',
  description: 'The page you were looking for could not be found.',
  noindex: true,
  body: pageHero({
    eyebrow: 'Page not found',
    title: 'This page has moved or no longer exists',
    lead: 'The link you followed may be out of date. Start again from the home page, or go straight to the solar calculator.',
    crumbs: [{ label: 'Page not found' }],
    actions: btn('Go to the home page', 'index.html', 'sun', 'arrow') + btn('Solar calculator', links.calculator, 'ghost-light'),
  }),
};
