import { createContext, useContext, useState, useCallback } from '@wordpress/element';
import type { ReactNode } from 'react';

type BlockAttributes = Record<string, any>;
type SetAttributesFunction = (attributes: Partial<BlockAttributes>) => void;

export interface BlockContextValue {
  attributes: BlockAttributes;
  updateAttribute: (key: string, value: any) => void;
  getAttribute: (key: string) => any;
  selectedComponent: string | null;
  setSelectedComponent: (id: string | null) => void;
  isComponentSelected: (id: string) => boolean;
}

interface BlockProviderProps {
  attributes: BlockAttributes;
  setAttributes: SetAttributesFunction;
  children: ReactNode;
}

type BlockContextType = React.Context<BlockContextValue | undefined>;

export const BlockContext: BlockContextType = createContext<BlockContextValue | undefined>(undefined);

export const BlockProvider = ({ attributes, setAttributes, children }: BlockProviderProps) => {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  const updateAttribute = (key: string, value: any): void => {
    setAttributes({ [key]: value });
  };

  const isComponentSelected = useCallback((id: string) => {
    return selectedComponent === id;
  }, [selectedComponent]);

  const contextValue: BlockContextValue = {
    attributes,
    updateAttribute,
    getAttribute: (key: string): any => attributes[key],
    selectedComponent,
    setSelectedComponent,
    isComponentSelected
  };

  return (
    <BlockContext.Provider value={contextValue}>
      {children}
    </BlockContext.Provider>
  );
};

export const useBlockContext = (): BlockContextValue => {
  const context = useContext(BlockContext);
  if (!context) {
    throw new Error('useBlockContext must be used within BlockProvider');
  }
  return context;
};
