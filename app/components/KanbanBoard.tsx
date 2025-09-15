
"use client";

import React, { useEffect, useState } from "react";
import { Card, Spin, Empty } from "antd";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "react-beautiful-dnd";

type Todo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

type Columns = {
  [key: string]: {
    id: string;
    title: string;
    color: string;
    items: Todo[];
  };
};

const columnOrder = ["pending", "inprogress", "completed"];

export default function KanbanBoard() {
  const [columns, setColumns] = useState<Columns | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await fetch("https://dummyjson.com/todos?limit=30");
        if (!res.ok) throw new Error("Failed to fetch todos");
        const json = await res.json();
        const todos: Todo[] = json.todos ?? [];

        const pending: Todo[] = [];
        const inprogress: Todo[] = [];
        const completed: Todo[] = [];

        todos.forEach((t) => {
          if (t.completed) completed.push(t);
          else {
            if (t.id % 2 === 0) pending.push(t);
            else inprogress.push(t);
          }
        });

        setColumns({
          pending: { id: "pending", title: "Pending", color: "bg-yellow-50", items: pending },
          inprogress: { id: "inprogress", title: "In Progress", color: "bg-blue-50", items: inprogress },
          completed: { id: "completed", title: "Completed", color: "bg-green-50", items: completed },
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const onDragEnd = (result: DropResult) => {
    const { destination, source } = result;
    if (!destination || !columns) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index)
      return;

    const sourceCol = columns[source.droppableId];
    const destCol = columns[destination.droppableId];

 
    const sourceItems = Array.from(sourceCol.items);
    const [moved] = sourceItems.splice(source.index, 1);


    const movedCopy: Todo = { ...moved, completed: destination.droppableId === "completed" };

    if (source.droppableId === destination.droppableId) {

      sourceItems.splice(destination.index, 0, movedCopy);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceCol,
          items: sourceItems,
        },
      });
      return;
    }


    const destItems = Array.from(destCol.items);
    destItems.splice(destination.index, 0, movedCopy);

    setColumns({
      ...columns,
      [source.droppableId]: {
        ...sourceCol,
        items: sourceItems,
      },
      [destination.droppableId]: {
        ...destCol,
        items: destItems,
      },
    });

  
  };

  if (loading || !columns) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spin size="large" />
      </div>
    );
  }

  if (columnOrder.every((key) => !columns[key] || columns[key].items.length === 0)) {
    return (
      <div className="p-8">
        <Empty description="No todos found" />
      </div>
    );
  }

  return (
    <div className="w-full -ml-5">
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 px-4 py-6 min-h-[60vh]">
          {columnOrder.map((colKey) => {
            const col = columns[colKey];
            return (
              <div key={col.id} className={`flex-shrink-0 w-[360px] rounded-md p-3 ${col.color} border`}>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{col.title}</h3>
                  <div className="text-sm text-gray-500">{col.items.length}</div>
                </div>

               
                <Droppable droppableId={colKey}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="space-y-3 min-h-[200px] transition-colors"
                      style={{
                        background: snapshot.isDraggingOver ? "rgba(0,0,0,0.03)" : "transparent",
                        padding: 8,
                        borderRadius: 6,
                      }}
                    >
                      {col.items.map((item, index) => (
                        <Draggable draggableId={String(item.id)} index={index} key={item.id}>
                          {(dragProvided, dragSnapshot) => (
                          
                            <div
                              ref={dragProvided.innerRef}
                              {...dragProvided.draggableProps}
                              {...dragProvided.dragHandleProps}
                              style={{
                                ...dragProvided.draggableProps.style,
                              }}
                            >
                              <Card
                                size="small"
                                className={`mb-2 cursor-grab ${dragSnapshot.isDragging ? "shadow-lg" : ""}`}
                              >
                                <div className="flex justify-between items-start gap-3">
                                  <div className="flex-1">
                                    <div className="font-medium text-sm">
                                      #{item.id} — {item.todo}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">
                                      userId: {item.userId} • completed: {String(item.completed)}
                                    </div>
                                  </div>
                                </div>
                              </Card>
                            </div>
                          )}
                        </Draggable>
                      ))}

                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
}
