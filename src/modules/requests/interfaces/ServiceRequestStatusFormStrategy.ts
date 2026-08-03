import { UseFormReturn } from "react-hook-form";

export interface ServiceRequestStatusFormStrategy {
  title: string;
  buttonLabel: string;
  submitingLabel: string;
  required_fields?: Record<string, boolean>;
  disabled_fields?: Record<string, boolean>;
  visible_fields?: Record<string, boolean>;
  //For React hook form states
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<any, any, any>;
  form_states?: {
    enabled: boolean;
    setEnabled: (value: boolean) => void;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  schema: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  meta ?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSubmit: (data: any) => Promise<void>;
}
