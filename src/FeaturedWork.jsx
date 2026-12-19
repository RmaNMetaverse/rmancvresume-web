import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gameLinks, popularTracks, pressFeatures, soundCloudProfile } from './featuredWork.js';

function WorkLinks({ links, print }) {
  return <ul className="work-links">
    {links.map(({ title, url }) => <li key={url}>
      <a href={url} target={print ? undefined : '_blank'} rel={print ? undefined : 'noreferrer'}>
        <span>{title}</span>
        {!print && <ArrowUpRight size={15} aria-hidden="true" />}
      </a>
    </li>)}
  </ul>;
}

function SoundCloudTracks() {
  const [selectedTrack, setSelectedTrack] = useState(null);
  return <div className="soundcloud-tracks">
    <div className="soundcloud-heading">
      <h3>Popular tracks on SoundCloud</h3>
      <a href={soundCloudProfile} target="_blank" rel="noreferrer">
        Full profile <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
    <div className="soundcloud-options" role="group" aria-label="Choose a track to load">
      {popularTracks.map(track => <button
        key={track.id}
        type="button"
        aria-pressed={selectedTrack === track}
        onClick={() => setSelectedTrack(track)}
      >
        {track.title}
      </button>)}
    </div>
    {selectedTrack && <iframe
      title={`SoundCloud player for ${selectedTrack.title}`}
      src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(`https://api.soundcloud.com/tracks/${selectedTrack.id}`)}&visual=false&auto_play=false&show_comments=false&show_reposts=false&show_teaser=false&hide_related=true`}
      width="100%"
      height="110"
    />}
  </div>;
}

export default function FeaturedWork({ print = false }) {
  const headingId = print ? 'paper-work-heading' : 'featured-work-heading';
  return <section
    id={print ? undefined : 'work'}
    className={print ? 'paper-work' : 'featured-work wrap'}
    aria-labelledby={headingId}
  >
    <h2 id={headingId}>Featured work</h2>
    <div className="work-columns">
      <div>
        <h3>Featured in 80 Level</h3>
        <WorkLinks links={pressFeatures} print={print} />
      </div>
      <div>
        <h3>Game development</h3>
        <WorkLinks links={gameLinks} print={print} />
      </div>
    </div>
    {!print && <SoundCloudTracks />}
  </section>;
}
