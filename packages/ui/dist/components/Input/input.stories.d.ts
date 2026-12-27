import type { StoryObj } from '@storybook/react-vite';
import { type FormFieldProps } from '../FormField';
import { Input, type InputProps } from './input';
type StoryArgs = InputProps & Pick<FormFieldProps, 'label' | 'hint' | 'error'>;
declare const meta: {
    title: string;
    component: typeof Input;
    render: (args: StoryArgs) => import("react").JSX.Element;
    args: {
        label: string;
        placeholder: string;
        disabled: false;
        required: false;
    };
    argTypes: {
        label: {
            control: "text";
        };
        placeholder: {
            control: "text";
        };
        hint: {
            control: "text";
        };
        error: {
            control: "text";
        };
        disabled: {
            control: "boolean";
        };
        required: {
            control: "boolean";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Playground: Story;
export declare const Standalone: Story;
export declare const WithHint: Story;
export declare const WithError: Story;
export declare const WithRequired: Story;
export declare const WithDisabled: Story;
export declare const WithReadonly: Story;
export declare const WithReactHookForm: Story;
//# sourceMappingURL=input.stories.d.ts.map