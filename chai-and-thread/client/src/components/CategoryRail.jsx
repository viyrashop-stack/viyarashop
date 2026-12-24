import { useRef } from 'react';

import analogueWatch from '../assets/category-analogue-watch.svg';
import drones from '../assets/category-drones.svg';
import smartwatch from '../assets/category-smartwatch.svg';
import gimbal from '../assets/category-gimbal.svg';
import projectors from '../assets/category-projectors.svg';
import phones from '../assets/category-phones.svg';
import tablet from '../assets/category-tablet.svg';
import gamingConsole from '../assets/category-gaming-console.svg';
import cameras from '../assets/category-cameras.svg';

const categories = [
  { label: 'Analogue Watch', href: '/?category=Electronics', image: analogueWatch },
  { label: 'Drones', href: '/?category=Electronics', image: drones },
  { label: 'Smartwatch', href: '/?category=Electronics', image: smartwatch },
  { label: 'Gimbal', href: '/?category=Electronics', image: gimbal },
  { label: 'Projectors', href: '/?category=Electronics', image: projectors },
  { label: 'Phones', href: '/?category=Mobiles', image: phones },
  { label: 'Tablet', href: '/?category=Electronics', image: tablet },
  { label: 'Gaming Console', href: '/?category=Electronics', image: gamingConsole },
  { label: 'Cameras', href: '/?category=Electronics', image: cameras }
];

export default function CategoryRail() {
  const viewportRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false, suppressClick: false });

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const viewport = viewportRef.current;
    dragRef.current = { active: true, startX: event.clientX, startScrollLeft: viewport.scrollLeft, moved: false, suppressClick: false };
    viewport.classList.add('is-dragging');
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 5) {
      if (!drag.moved) viewportRef.current.setPointerCapture?.(event.pointerId);
      drag.moved = true;
      drag.suppressClick = true;
    }
    viewportRef.current.scrollLeft = drag.startScrollLeft - distance;
  };

  const handlePointerUp = (event) => {
    const viewport = viewportRef.current;
    dragRef.current.active = false;
    viewport.classList.remove('is-dragging');
    if (viewport.hasPointerCapture?.(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    if (dragRef.current.suppressClick) {
      window.setTimeout(() => {
        dragRef.current.suppressClick = false;
      }, 0);
    }
  };

  const preventDraggedLink = (event) => {
    if (!dragRef.current.suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    dragRef.current.suppressClick = false;
  };

  const scrollRail = (distance) => viewportRef.current?.scrollBy({ left: distance, behavior: 'smooth' });

  return (
    <section className="category-rail" aria-label="Shop categories">
      <div className="category-rail-shell">
        <button className="category-rail-arrow category-rail-arrow-left" type="button" onClick={() => scrollRail(-280)} aria-label="Scroll categories left">&larr;</button>
        <div
          className="category-rail-viewport"
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClickCapture={preventDraggedLink}
        >
          <div className="category-rail-track">
            {categories.map((category) => (
              <a className="category-rail-item" href={category.href} key={category.label} draggable="false">
                <span className="category-rail-image"><img src={category.image} alt="" width="110" height="110" loading="lazy" decoding="async" draggable="false" /></span>
                <span className="category-rail-label">{category.label}</span>
              </a>
            ))}
          </div>
        </div>
        <button className="category-rail-arrow category-rail-arrow-right" type="button" onClick={() => scrollRail(280)} aria-label="Scroll categories right">&rarr;</button>
      </div>
    </section>
  );
}
