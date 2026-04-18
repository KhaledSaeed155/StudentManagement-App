import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // المسارات العادية ممكن تسيبها Prerender
  { path: 'home', renderMode: RenderMode.Prerender },
  { path: 'students', renderMode: RenderMode.Prerender },

  // المسارات اللي فيها :id خليها Server عشان ما يطلبش منك getPrerenderParams
  { path: 'student/:id', renderMode: RenderMode.Server },
  { path: 'edit-student/:id', renderMode: RenderMode.Server },
  
  // أي مسار تاني
  { path: '**', renderMode: RenderMode.Prerender },
];