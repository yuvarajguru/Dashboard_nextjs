
"use client";

import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { FixedSizeList as List } from "react-window";
import InfiniteLoader from "react-window-infinite-loader";
import { Button } from "antd";
import { useRouter } from "next/navigation";

const PAGE_SIZE = 30;

export default function ProductListVirtualized() {
  const [items, setItems] = useState<any[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMap, setLoadingMap] = useState<Record<number, boolean>>({});
  const router = useRouter();

  const isItemLoaded = (index: number) => !!items[index];

  const loadMoreItems = async (startIndex: number, stopIndex: number) => {
    const page = Math.floor(startIndex / PAGE_SIZE) + 1;
    const skip = (page - 1) * PAGE_SIZE;
    try {
      const resp = await axios.get(`https://dummyjson.com/products?limit=${PAGE_SIZE}&skip=${skip}`);
      const newItems = resp.data.products ?? [];
      setItems((prev) => {
        const copy = [...prev];
        newItems.forEach((it : any, i :any) => { copy[skip + i] = it; });
        return copy;
      });
      setHasMore((resp.data.total ?? 0) > (skip + newItems.length));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMoreItems(0, PAGE_SIZE - 1);
  }, []);

  const Item = ({ index, style }: { index: number; style: any }) => {
    const product = items[index];
    if (!product) return <div style={style}>Loading...</div>;
    return (
      <div style={style} className="p-2 border-b flex justify-between items-center">
        <div>
          <div className="font-medium">{product.title}</div>
          <div className="text-sm text-gray-500">{product.category}</div>
        </div>
        <div>
          <Button size="small" onClick={() => router.push(`/products/${product.id}`)}>View</Button>
        </div>
      </div>
    );
  };

  return (
    <InfiniteLoader
      isItemLoaded={isItemLoaded}
      itemCount={hasMore ? items.length + PAGE_SIZE : items.length}
      loadMoreItems={loadMoreItems}
    >
      {({ onItemsRendered, ref } : any) => (
        <List
          height={600}
          itemCount={hasMore ? items.length + PAGE_SIZE : items.length}
          itemSize={72}
          onItemsRendered={onItemsRendered}
          ref={ref}
          width={"100%"}
        >
          {Item}
        </List>
      )}
    </InfiniteLoader>
  );
}
