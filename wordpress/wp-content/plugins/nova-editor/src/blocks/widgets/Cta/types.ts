import { WithPrefix } from "@shared/lib/helpers/with-prefix.ts";

import { SectionAttributes } from "@shared/ui/layout/Section/types.ts"
import { HeadingAttributes } from "@shared/ui/typography/Heading/types.ts";
import { TextAttributes } from "@shared/ui/typography/Text/types.ts";
import { ButtonAttributes } from "@shared/ui/interactive/Button/types.ts";

type CtaButtonAttributes = WithPrefix<'button', ButtonAttributes>;

type CtaSectionAttributes = Pick<SectionAttributes, 'background'>

export interface CtaAttributes
    extends CtaSectionAttributes,
        HeadingAttributes,
        TextAttributes,
        CtaButtonAttributes {}

export interface CtaSaveAttributes extends CtaAttributes {
    className?: string;
}

export interface CtaEditAttributes {
    attributes: CtaSaveAttributes;
    setAttributes: (attributes: Partial<CtaAttributes>) => void;
}
