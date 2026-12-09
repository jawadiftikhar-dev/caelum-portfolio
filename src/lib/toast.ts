export type ToastVariant = "success" | "error" | "info";

export type ToastMessage = {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
};

type ToastOptions = { description?: string };

let sequence = 0;
let messages: ToastMessage[] = [];
const listeners = new Set<(messages: ToastMessage[]) => void>();

function emit() {
  for (const listener of listeners) listener(messages);
}

function dismiss(id: number) {
  messages = messages.filter((message) => message.id !== id);
  emit();
}

function push(variant: ToastVariant, title: string, options?: ToastOptions) {
  const id = ++sequence;
  messages = [...messages.slice(-3), { id, title, description: options?.description, variant }];
  emit();
  if (typeof window !== "undefined") {
    window.setTimeout(() => dismiss(id), 5200);
  }
  return id;
}

export const toast = {
  success: (title: string, options?: ToastOptions) => push("success", title, options),
  error: (title: string, options?: ToastOptions) => push("error", title, options),
  info: (title: string, options?: ToastOptions) => push("info", title, options),
  dismiss,
};

export function subscribeToToasts(listener: (messages: ToastMessage[]) => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getToasts() {
  return messages;
}
