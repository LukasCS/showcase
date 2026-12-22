/**
 * The page texts of the site in English, the source of every translation. The other languages in this folder
 * have the same keys and the same {placeholders}; a test compares them.
 */
import type { Project } from '../projects';

export const LANG = 'en' as const;

export const ui = {
  'meta.title': 'Found Skills: one project per skill',
  'meta.titleTemplate': '%s · Found Skills',
  'meta.description': '{count} finished projects, each built to learn and show one skill: games, tools and backends you can try in the browser.',
  'nav.skip': 'Skip to the content',
  'nav.projects': 'Projects',
  'nav.github': 'GitHub',
  'nav.language': 'Language',
  'foot.finished': '{count} of {planned} planned projects are finished. Each one was seen working before it was listed here.',
  'foot.builtWith': 'Built with Next.js as plain files.',
  'foot.source': 'Source of this site',
  'home.eyebrow': 'Lukas Brkovic Leighton · One project per skill',
  'home.title': 'Skills are easier to believe when you can play with them.',
  'home.lead': 'A list of {planned} skills that job postings ask for, and one project for each: small, finished, and useful or fun. {count} are done. {live} of them run right here in the browser.',
  'grid.heading': 'Projects',
  'grid.all': 'All',
  'grid.filterGroup': 'Filter the projects',
  'grid.onlyLive': 'Only what runs in the browser',
  'grid.countAll': 'All {count} projects',
  'grid.countSome': '{shown} of {count} projects',
  'grid.none': 'Nothing fits both filters. Take one away.',
  'kind.game': 'Games',
  'kind.tool': 'Tools',
  'kind.library': 'Libraries',
  'kind.backend': 'Backends',
  'kind.learning': 'Learn by playing',
  'card.live': 'Runs in the browser',
  'card.recorded': 'A recorded run to watch',
  'card.noLive': 'Runs with one command',
  'project.eyebrow': 'Skill {row} of the plan: {skill}',
  'project.eyebrowExtra': 'Beyond the plan: {skill}',
  'project.readCode': 'Read the code',
  'project.what': 'What it is',
  'project.noAddress': 'No public address.',
  'project.checked': 'How it was checked',
  'project.stack': 'Built with',
  'project.pictures': 'Pictures',
  'project.otherProjects': 'Other projects',
  'project.before': 'Before',
  'project.next': 'Next',
  'project.backTo': 'Back to',
  'project.allProjects': 'all projects',
  'demo.title': 'Try it here',
  'demo.stop': 'Stop it',
  'demo.start': 'Start {name} on this page',
  'demo.loadsFrom': 'It loads from',
  'demo.iframeTitle': '{name}, running',
  'notFound.title': 'There is no page at this address.',
  'notFound.lead': 'The project may have been renamed.',
  'notFound.link': 'All projects are listed on the first page.',
  'translation.note': '',
} as const;

/** English is the source: every project already is in English. */
export const localize = (project: Project): Project => project;
