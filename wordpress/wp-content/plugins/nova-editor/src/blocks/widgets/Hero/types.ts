import { WithPrefix } from "@shared/lib/helpers/with-prefix.ts";

import { SectionAttributes } from "@shared/ui/layout/Section/types.ts"

import { HeadingAttributes } from "@shared/ui/typography/Heading/types.ts";
import { TextAttributes } from "@shared/ui/typography/Text/types.ts";

import { ButtonAttributes } from "@shared/ui/interactive/Button/types.ts";

import { ImageAttributes } from "@shared/ui/media/Image/types.ts";

type HeroSectionAttributes = Pick<SectionAttributes, 'background'>

type MainButtonAttributes = WithPrefix<'mainButton', ButtonAttributes>;
type SecondaryButtonAttributes = WithPrefix<'secondaryButton', ButtonAttributes>;

type HeroImageAttributes = WithPrefix<'media', ImageAttributes>;

export interface HeroAttributes
    extends HeroSectionAttributes,
        HeadingAttributes,
        TextAttributes,
        MainButtonAttributes,
        SecondaryButtonAttributes,
        HeroImageAttributes {}

export interface HeroSaveAttributes extends HeroAttributes {
    className?: string;
}

export interface HeroEditAttributes {
    attributes: HeroSaveAttributes;
    setAttributes: (attributes: Partial<HeroAttributes>) => void;
}
