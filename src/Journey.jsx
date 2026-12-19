import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, ListFilter, X } from 'lucide-react';
import { experience } from './data';
import './journey.css';

const categories = [...new Set(experience.map(role => role.type))];
const number = value => String(value).padStart(2, '0');

function Illustration({ role }) {
  return <span className="role-art" aria-hidden="true">
    <img src={`${import.meta.env.BASE_URL}journey/${role.id}.svg`} alt="" draggable="false" />
  </span>;
}

export default function Journey() {
  const [category, setCategory] = useState('');
  const [current, setCurrent] = useState(null);
  const [seen, setSeen] = useState([]);
  const dialog = useRef(null);
  const article = useRef(null);
  const swipe = useRef(null);
  const roles = experience.filter(role => !category || role.type === category);
  const position = roles.indexOf(current);

  useLayoutEffect(() => {
    if (!current) return;
    if (!dialog.current.open) dialog.current.showModal();
    article.current.scrollTop = 0;
  }, [current]);

  function open(role) {
    setCurrent(role);
    setSeen(ids => ids.includes(role.id) ? ids : [...ids, role.id]);
  }

  function step(direction) {
    if (roles.length > 1) open(roles[(position + direction + roles.length) % roles.length]);
  }

  function endSwipe(event) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(end.clientY - start.clientY)) {
      step(dx < 0 ? 1 : -1);
    }
  }

  return <section id="experience" className="journey wrap" aria-labelledby="journey-title">
    <div className="eyebrow">02 / THE JOURNEY</div>
    <div className="journey-head">
      <h2 id="journey-title">A career across <span className="serif">worlds.</span></h2>
      <div className="journey-tools">
        <div className="journey-progress" aria-live="polite">
          <div aria-hidden="true">{experience.map(role =>
            <i key={role.id} className={seen.includes(role.id) ? 'visited' : ''} />
          )}</div>
          {number(seen.length)} / {number(experience.length)} explored
        </div>
        <label className="journey-filter">
          <ListFilter size={15} aria-hidden="true" />
          <select aria-label="Filter experience" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All roles</option>
            {categories.map(type => <option key={type}>{type}</option>)}
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </label>
      </div>
    </div>
    <div className="role-grid">
      {roles.map(role => <button className="role-card" key={role.id} data-role={role.id}
        aria-haspopup="dialog" onClick={() => open(role)}>
        <span className="role-number">
          {number(experience.indexOf(role) + 1)}
          {seen.includes(role.id) && <Check size={14} aria-label="Explored" />}
        </span>
        <ArrowUpRight className="role-open" size={18} aria-hidden="true" />
        <Illustration role={role} />
        <span className="role-label">{role.label}</span>
        <span className="role-date">{role.date}</span>
      </button>)}
    </div>
    <dialog className="role-dialog" ref={dialog} aria-labelledby="role-title" onClose={() => setCurrent(null)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}>
      <div className="role-viewer">
        <button className="role-close" aria-label="Close experience" onClick={() => dialog.current.close()}>
          <X size={20} />
        </button>
        {current && <article ref={article} data-role={current.id} tabIndex={0} aria-labelledby="role-title"
          onTouchStart={e => { swipe.current = e.touches.length === 1 ? e.touches[0] : null; }}
          onTouchCancel={() => { swipe.current = null; }} onTouchEnd={endSwipe}>
          <Illustration role={current} />
          <div className="role-copy" key={current.id}>
            <div className="role-date">{current.date}</div>
            <h3 id="role-title" aria-live="polite">{current.title}</h3>
            <div className="role-company">{current.company}{current.location && ` · ${current.location}`}</div>
            <p>{current.description}</p>
            {current.details && <p>{current.details}</p>}
            <ul>{current.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          </div>
        </article>}
        {roles.length > 1 && <div className="role-controls">
          <button onClick={() => step(-1)}><ArrowLeft size={17} /> Previous</button>
          <span aria-live="polite">{number(position + 1)} / {number(roles.length)}</span>
          <button onClick={() => step(1)}>Next <ArrowRight size={17} /></button>
        </div>}
      </div>
    </dialog>
  </section>;
}
