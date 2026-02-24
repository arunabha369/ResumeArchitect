import React from 'react';
import { useResume } from '../../context/ResumeContext';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';

const SortableItem = ({ id, label }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="sortable-item">
            <div {...attributes} {...listeners} className="drag-handle">
                <GripVertical size={20} />
            </div>
            <span className="sortable-label">{label}</span>
        </div>
    );
};

const StructureEditor = () => {
    const { resumeData, reorderSections } = useResume();
    const { layout } = resumeData;
    const { sectionOrder } = layout;

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            const oldIndex = sectionOrder.indexOf(active.id);
            const newIndex = sectionOrder.indexOf(over.id);
            reorderSections(arrayMove(sectionOrder, oldIndex, newIndex));
        }
    };

    const sectionLabels = {
        'experience': 'Work Experience',
        'education': 'Education',
        'skills': 'Skills',
        'projects': 'Projects',
    };

    return (
        <div className="structure-editor">
            <div className="form-header">
                <h2>Reorder Sections</h2>
                <p>Drag and drop to change the order of sections on your resume.</p>
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
            >
                <SortableContext
                    items={sectionOrder}
                    strategy={verticalListSortingStrategy}
                >
                    <div className="sortable-list">
                        {sectionOrder.map((id) => (
                            // Only render if we have a label for it (skip unknown IDs if any default changed)
                            sectionLabels[id] ? (
                                <SortableItem key={id} id={id} label={sectionLabels[id]} />
                            ) : null
                        ))}
                    </div>
                </SortableContext>
            </DndContext>
        </div>
    );
};

export default StructureEditor;
