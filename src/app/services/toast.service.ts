import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: number;
  type: ToastType;
  title: string;
  message?: string;
  removing?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 0;
  toasts = signal<Toast[]>([]);

  private show(type: ToastType, title: string, message?: string, duration = 3500) {
    const id = ++this.nextId;
    this.toasts.update(list => [...list, { id, type, title, message }]);
    setTimeout(() => this.startRemove(id), duration);
  }

  success(title: string, message?: string) { this.show('success', title, message); }
  error(title: string, message?: string)   { this.show('error',   title, message, 5000); }
  warning(title: string, message?: string) { this.show('warning', title, message); }
  info(title: string, message?: string)    { this.show('info',    title, message); }

  startRemove(id: number) {
    // Mark as removing for exit animation
    this.toasts.update(list =>
      list.map(t => t.id === id ? { ...t, removing: true } : t)
    );
    setTimeout(() => this.remove(id), 280);
  }

  private remove(id: number) {
    this.toasts.update(list => list.filter(t => t.id !== id));
  }
}
