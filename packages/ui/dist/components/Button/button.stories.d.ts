import type { StoryObj } from '@storybook/react-vite';
import { Button, type ButtonSize, type ButtonVariant } from './button';
declare const meta: {
    title: string;
    component: typeof Button;
    args: {
        children: string;
        variant: "primary";
        size: "md";
        disabled: false;
        loading: false;
    };
    argTypes: {
        variant: {
            control: "radio";
            options: ButtonVariant[];
        };
        size: {
            control: "radio";
            options: ButtonSize[];
        };
        children: {
            control: "text";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Playground: Story;
export declare const BothThemes: Story;
//# sourceMappingURL=button.stories.d.ts.map