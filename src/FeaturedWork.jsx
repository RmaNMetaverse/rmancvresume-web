import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { socialProfiles } from './brand';

const clipUrl = 'https://www.youtube.com/watch?v=qZ1DJrCKV3g';
const imdbUrl = socialProfiles.find(profile => profile.icon === 'imdb').url;

const pressFeatures = [
  {
    title: 'OSC-controlled foliage growth in UE5',
    url: 'https://80.lv/articles/awesome-interactive-osc-controlled-foliage-growth-effect-made-with-ue5',
  },
  {
    title: 'Connecting a physical keyboard to its UE5 counterpart',
    url: 'https://80.lv/articles/connect-your-keyboard-to-virtual-one-with-this-unreal-engine-5-project',
  },
  {
    title: 'Controlling Unreal Engine lighting with a physical switch',
    url: 'https://80.lv/articles/controlling-lighting-in-unreal-engine-with-a-real-life-light-switch',
  },
  {
    title: 'Controlling UE5 cloners with a Galaxy Buds case',
    url: 'https://80.lv/articles/controlling-unreal-engine-5-cloners-with-galaxy-buds-case',
  },
];

export default function FeaturedWork({ print = false }) {
  const headingId = print ? 'paper-work-heading' : 'featured-work-heading';

  return <section
    id={print ? undefined : 'work'}
    className={print ? 'paper-work' : 'featured-work wrap'}
    aria-labelledby={headingId}
  >
    <h2 id={headingId}>Featured work</h2>
    <div className="feature-columns">
      <div>
        <h3>Featured in 80 Level</h3>
        <ul className="work-links">
          {pressFeatures.map(({ title, url }) => <li key={url}>
            <a href={url} target={print ? undefined : '_blank'} rel={print ? undefined : 'noreferrer'}>
              <span>{title}</span>
              {!print && <ArrowUpRight size={15} aria-hidden="true" />}
            </a>
          </li>)}
        </ul>
      </div>
      <div>
        <h3>Credits</h3>
        <ul className="work-links">
          <li>
            <a href={clipUrl} target={print ? undefined : '_blank'} rel={print ? undefined : 'noreferrer'}>
              <span>Original music for BBC Persian’s Click Nowruz special</span>
              {!print && <ArrowUpRight size={15} aria-hidden="true" />}
            </a>
          </li>
          <li>
            <a href={imdbUrl} target={print ? undefined : '_blank'} rel={print ? undefined : 'noreferrer'}>
              <span>IMDb · Virtual Production Technician / Technical Artist</span>
              {!print && <ArrowUpRight size={15} aria-hidden="true" />}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>;
}
