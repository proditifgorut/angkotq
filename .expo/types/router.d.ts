/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string = string> extends Record<string, unknown> {
      StaticRoutes: `/` | `/_sitemap` | `/admin/analytics` | `/admin/dashboard` | `/admin/manage-fleet` | `/admin/manage-routes` | `/admin/manage-users` | `/admin/reports` | `/admin/security` | `/auth/login` | `/auth/register` | `/components/MapView` | `/components/ScreenHeader` | `/components/UserListItem` | `/driver/chat` | `/driver/dashboard` | `/lib/supabase` | `/operator/dashboard` | `/operator/live-map` | `/operator/manage-drivers` | `/passenger/dashboard` | `/types`;
      DynamicRoutes: never;
      DynamicRouteTemplate: never;
    }
  }
}
