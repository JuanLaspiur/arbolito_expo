// src/services/treeService.ts
import treesData from './tree-harcode.data.json';
import { Tree } from '../types/tree';

export const getTrees = async (): Promise<Tree[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(treesData as Tree[]), 500);
  });
};
