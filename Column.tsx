import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

interface ColumnProps {
    id: string;
    items: string[];
    children: React.ReactNode;
}

export const Column: React.FC<ColumnProps> = ({ id, items, children }) => {
    const { setNodeRef } = useDroppable({ id });

    return (
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
            <div ref={setNodeRef} className="flex flex-col flex-1 gap-6 min-w-[300px]">
                {children}
            </div>
        </SortableContext>
    );
}