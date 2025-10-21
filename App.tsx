import React, { useState, useContext, useMemo } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  DragOverEvent,
  closestCorners,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';

import Snowstorm from './Snowstorm';
import ContentWindow from './ContentWindow';
import InfoBox from './InfoBox';
import { DraggableItem } from './DraggableItem';
import SocialsBox from './SocialsBox';
import MusicPlayer from './MusicPlayer';
import ThemeCustomizer from './ThemeCustomizer';
import { ThemeProvider, ThemeContext } from './ThemeContext';
import { Column } from './Column';
import './stuck.css';


const ThemedApp: React.FC = () => {
  const itemComponents = useMemo(() => ({
    infobox: <InfoBox />,
    discord: <ContentWindow />,
    musicplayer: <MusicPlayer />,
    theme: <ThemeCustomizer />,
    socials: <SocialsBox />,
  }), []);

  const [columns, setColumns] = useState<Record<string, string[]>>({
    'column-1': ['discord', 'socials'],
    'column-2': ['musicplayer', 'theme'],
    'column-3': ['infobox'],
  });
  
  const [activeId, setActiveId] = useState<string | null>(null);
  const { bgColors, particleCount } = useContext(ThemeContext);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const findContainer = (id: string) => {
    if (id in columns) {
      return id;
    }
    return Object.keys(columns).find((key) => columns[key].includes(id));
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeContainer = findContainer(activeId);
    const overContainer = findContainer(overId);

    if (!activeContainer || !overContainer || activeId === overId) {
      return;
    }
    
    setColumns((prev) => {
      const activeItems = prev[activeContainer];
      const overItems = prev[overContainer];
      const activeIndex = activeItems.indexOf(activeId);
      let overIndex = overItems.indexOf(overId);

      let newColumns = { ...prev };

      if (activeContainer === overContainer) {
        if (activeIndex !== overIndex) {
          newColumns[activeContainer] = arrayMove(overItems, activeIndex, overIndex);
        }
      } else {
        if (overId in prev) {
            overIndex = overItems.length;
        }
        
        if (overIndex === -1) {
          overIndex = overItems.length;
        }

        newColumns[activeContainer] = activeItems.filter((item) => item !== activeId);
        newColumns[overContainer] = [
          ...overItems.slice(0, overIndex),
          activeId,
          ...overItems.slice(overIndex),
        ];
      }
      return newColumns;
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    // onDragOver handles all state updates, onDragEnd just cleans up.
    setActiveId(null);
  };
  
  const handleDragCancel = () => {
    setActiveId(null);
  };

  const backgroundStyle = {
    background: `linear-gradient(-45deg, ${bgColors.color1}, ${bgColors.color2}, ${bgColors.color1})`,
    backgroundSize: '400% 400%',
    animation: 'gradient-animation 25s linear infinite',
  };

  const activeItemComponent = activeId ? itemComponents[activeId] : null;

  const backgroundParticleCount = Math.floor(particleCount * 0.7);
  const foregroundParticleCount = particleCount - backgroundParticleCount;

  return (
    <main 
      style={backgroundStyle}
      className={`min-h-screen w-full flex items-start justify-center overflow-auto relative pt-20 pb-6 px-4 sm:pt-24 sm:pb-8 sm:px-6 ${activeId ? 'dragging' : ''}`}
    >
      <div className="grid-background"></div>
      <Snowstorm count={backgroundParticleCount} layer="background" />
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div className="relative z-10 flex flex-col md:flex-row gap-6 w-full max-w-7xl mx-auto">
          {Object.entries(columns).map(([columnId, itemIds]) => (
            <Column key={columnId} id={columnId} items={itemIds}>
              {itemIds.map((itemId) => (
                <DraggableItem key={itemId} id={itemId}>
                  {itemComponents[itemId]}
                </DraggableItem>
              ))}
            </Column>
          ))}
        </div>
        
        <DragOverlay>
          {activeId && activeItemComponent ? (
             <DraggableItem id={activeId} isOverlay>
                {activeItemComponent}
             </DraggableItem>
          ) : null}
        </DragOverlay>
      </DndContext>
      <Snowstorm count={foregroundParticleCount} layer="foreground" />
    </main>
  );
};


const App: React.FC = () => (
  <ThemeProvider>
    <ThemedApp />
  </ThemeProvider>
);

export default App;