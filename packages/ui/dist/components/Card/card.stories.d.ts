import type { StoryObj } from '@storybook/react-vite';
import { Card } from './card';
declare const meta: {
    title: string;
    component: typeof Card;
    args: {
        style: {
            maxWidth: number;
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Complete: Story;
export declare const ContentOnly: Story;
export declare const WithoutFooter: Story;
export declare const WithoutHeader: Story;
export declare const BothThemes: Story;
//# sourceMappingURL=card.stories.d.ts.map