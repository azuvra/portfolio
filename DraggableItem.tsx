import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface DraggableItemProps {
  id: string;
  children: React.ReactNode;
  isOverlay?: boolean;
}

export const DraggableItem: React.FC<DraggableItemProps> = ({ id, children, isOverlay }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: transition || 'transform 250ms ease, box-shadow 250ms ease',
    visibility: isDragging && !isOverlay ? 'hidden' : 'visible',
  };
  
  const overlayStyle: React.CSSProperties = {
     transform: 'scale(1.05)', 
     boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.5)'
  }

  if (isOverlay) {
    return <div style={overlayStyle}>{children}</div>
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
    >
      {children}
    </div>
  );
};
