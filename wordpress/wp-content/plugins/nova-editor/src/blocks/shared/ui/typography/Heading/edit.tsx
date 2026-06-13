import React from "react";
import { ToolbarGroup, ToolbarButton } from "@wordpress/components";
import { BlockControls, RichText } from "@wordpress/block-editor";

import { HeadingEditAttributes, HeadingLevel } from "./types.ts";

import { useBlockContext } from "@shared/context/BlockContext.tsx"
import { useBlockAttribute } from '@shared/hooks/useBlockAttribute.ts';

export const HeadingEdit: React.FC<HeadingEditAttributes> = ({
    attributeName = "",
    levelAttributeName = "",
    arrayKey,
    placeholder = 'Add heading...',
    allowedLevels = [2, 3],
    className
}) => {
    const { 
        value: title, 
        setValue: setTitle
    } = useBlockAttribute({
        name: attributeName,
        key: arrayKey
    });

    const { 
        value: level, 
        setValue: setLevel, 
    } = useBlockAttribute({
        name: levelAttributeName,
        key: arrayKey
    });

    const {
        setSelectedComponent,
        isComponentSelected 
    } = useBlockContext();

    const availableLevels = allowedLevels.filter(
        (lvl) => lvl >= 1 && lvl <= 6
    ) || [1, 2] as HeadingLevel[];

    const currentLevel = level || 2 as HeadingLevel;

    const titleTagName =  `h${currentLevel}` as keyof HTMLElementTagNameMap;

    // TODO: проверить, нужно ли выставлять значение по умолчанию
    // useEffect(() => {
    //     setLevel(level);
    // }, [level]);

    const getLevelLabel = (lvl: number) => {
        const labels = {
            1: "Heading 1",
            2: "Heading 2",
            3: "Heading 3",
            4: "Heading 4",
            5: "Heading 5",
            6: "Heading 6"
        };
        return labels[lvl as keyof typeof labels] || `H${lvl}`;
    };
    
    return (
        <>
            {isComponentSelected(attributeName) && (
                <BlockControls>
                    <ToolbarGroup>
                        {availableLevels.map((lvl) => (
                            <ToolbarButton
                                key={lvl}
                                label={getLevelLabel(lvl)}
                                onClick={() => setLevel(lvl)}
                                isPressed={level === lvl}
                                showTooltip={true}
                                placeholder={undefined}
                                onPointerEnterCapture={undefined}
                                onPointerLeaveCapture={undefined}
                            >
                                {lvl}
                            </ToolbarButton>
                        ))}
                    </ToolbarGroup>
                </BlockControls>
            )}

            <RichText
                identifier={attributeName}
                tagName={titleTagName}
                value={title}
                onChange={setTitle}
                onFocus={() => setSelectedComponent(attributeName)}
                placeholder={placeholder}
                className={className}
                allowedFormats={[]}
            />
        </>
    );
};
