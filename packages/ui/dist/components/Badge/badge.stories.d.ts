import type { StoryObj } from '@storybook/react-vite';
import { Badge, type BadgeSize, type BadgeVariant } from './badge';
declare const meta: {
    title: string;
    component: typeof Badge;
    args: {
        children: string;
        dot: false;
    };
    argTypes: {
        variant: {
            control: "radio";
            options: BadgeVariant[];
        };
        size: {
            control: "radio";
            options: BadgeSize[];
        };
        children: {
            control: "text";
        };
        dot: {
            control: "boolean";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Playground: Story;
export declare const BothThemes: Story;
//# sourceMappingURL=badge.stories.d.ts.map