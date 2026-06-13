import { useCallback } from 'react';
import { useBlockContext } from '@shared/context/BlockContext.tsx';

export interface UseBlockAttributeOptions<T = any> {
  name: string;
  key?: string | number;
  parentName?: string;
}

export interface UseBlockAttributeReturn<T = any> {
  value: T;
  setValue: (newValue: T) => void;
  componentId: string;
  isArrayMode: boolean;
  isNestedMode: boolean;
}

export const useBlockAttribute = <T = any>({
  name,
  key,
  parentName,
}: UseBlockAttributeOptions<T>): UseBlockAttributeReturn<T> => {
  const { attributes, updateAttribute } = useBlockContext();

  const isArrayMode = key !== undefined;
  const isNestedMode = parentName !== undefined;

  const componentId = isNestedMode
    ? `${parentName}_${key}_${name}`
    : isArrayMode
    ? `${name}_${key}`
    : name;

  const getValue = useCallback((): T => {
    if (isNestedMode && parentName) {
      const parentArray = (attributes[parentName] as any[]) || [];

      if (isArrayMode && key !== undefined) {
        const currentItem = parentArray[Number(key)] || {};
        return currentItem[name] as T;
      }

      return parentArray as T;
    }

    if (isArrayMode && !isNestedMode) {
      const items = (attributes[name] as any[]) || [];
      const currentItem = items[Number(key)] || {};
      return currentItem[componentId];
    }

    return attributes[name];
  }, [
    attributes,
    name,
    parentName,
    componentId,
    isArrayMode,
    isNestedMode,
    key,
  ]);

  const setValue = useCallback(
    (newValue: T) => {
      if (isNestedMode && parentName) {
        const parentArray = (attributes[parentName] as any[]) || [];

        if (isArrayMode && key !== undefined) {
          const newParentArray = [...parentArray];

          if (!newParentArray[Number(key)]) {
            newParentArray[Number(key)] = {};
          }

          newParentArray[Number(key)] = {
            ...newParentArray[Number(key)],
            [name]: newValue,
          };

          updateAttribute(parentName, newParentArray);
        } else {
          updateAttribute(parentName, newValue);
        }
        return;
      }

      if (isArrayMode && !isNestedMode) {
        const items = (attributes[name] as any[]) || [];
        const newItems = [...items];

        if (!newItems[Number(key)]) {
          newItems[Number(key)] = {};
        }

        newItems[Number(key)] = {
          ...newItems[Number(key)],
          [componentId]: newValue,
        };

        updateAttribute(name, newItems);
      } else {
        updateAttribute(name, newValue);
      }
    },
    [
      name,
      parentName,
      componentId,
      isArrayMode,
      isNestedMode,
      key,
      updateAttribute,
      attributes,
    ]
  );

  const value = getValue();

  return {
    value,
    setValue,
    componentId,
    isArrayMode,
    isNestedMode,
  };
};
