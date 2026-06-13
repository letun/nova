import React from "react";
import { MediaUpload, MediaUploadCheck } from "@wordpress/block-editor";

import { ImageEditAttributes } from "./types.ts";

import { useBlockContext } from "@shared/context/BlockContext.tsx"
import { useBlockAttribute } from '@shared/hooks/useBlockAttribute.ts';

export const ImageEdit: React.FC<ImageEditAttributes> = ({
    idAttributeName,
    srcAttributeName,
    altAttributeName,
    widthAttributeName,
    heightAttributeName,
    arrayKey,
    className
}) => {
    const {
        setSelectedComponent,
        isComponentSelected 
    } = useBlockContext();

    const { 
        value: id, 
        setValue: setId, 
    } = useBlockAttribute({
        name: idAttributeName,
        key: arrayKey
    });

    const {
        value: src, 
        setValue: setSrc, 
    } = useBlockAttribute({
        name: srcAttributeName,
        key: arrayKey
    });

    const {
        value: alt, 
        setValue: setAlt, 
    } = useBlockAttribute({
        name: altAttributeName,
        key: arrayKey
    });

    const {
        value: width, 
        setValue: setWidth, 
    } = useBlockAttribute({
        name: widthAttributeName,
        key: arrayKey
    });

    const {
        value: height, 
        setValue: setHeight, 
    } = useBlockAttribute({
        name: heightAttributeName,
        key: arrayKey
    });

    return (
        <MediaUploadCheck>
            <MediaUpload
                onSelect={({ id, url, alt, width, height }) => {
                    setSelectedComponent("");
                    setId(id);
                    setSrc(url);
                    setAlt(alt);
                    setWidth(width);
                    setHeight(height);
                }}
                allowedTypes={["image"]}
                value={id ?? undefined}
                render={({ open }) => (
                    <div onClick={open}>
                        <img
                            alt={alt}
                            src={
                                !src
                                    ? "/wp-content/plugins/nova-editor/src/images/Hero/584x265.png"
                                    : src
                            }
                            className={className}
                            width={width}
                            height={height}
                        />
                    </div>
                )}
            />
        </MediaUploadCheck>
    );
};
