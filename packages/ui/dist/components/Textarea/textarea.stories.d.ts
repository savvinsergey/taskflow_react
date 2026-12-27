import type { StoryObj } from '@storybook/react-vite';
import { Textarea } from './textarea';
declare const meta: {
    title: string;
    component: typeof Textarea;
    args: {
        placeholder: string;
        rows: number;
        disabled: false;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Playground: Story;
export declare const WithFormField: Story;
//# sourceMappingURL=textarea.stories.d.ts.map