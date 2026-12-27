import type { StoryObj } from '@storybook/react-vite';
import { FormField } from './form-field';
declare const meta: {
    title: string;
    component: typeof FormField;
    args: {
        label: string;
        required: true;
        hint: string;
        children: (props: import("./form-field").FieldControlProps) => import("react").JSX.Element;
    };
    argTypes: {
        children: {
            control: false;
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const WithError: Story;
//# sourceMappingURL=form-field.stories.d.ts.map