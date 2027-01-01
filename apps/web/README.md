# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Route authentication

`proxy.ts` checks the Laravel session through `GET /api/v1/user` before rendering guest or protected routes. Add future paths to both the appropriate path list and the static `config.matcher` in that file. Laravel continues to enforce authentication for API requests.

Set `NEXT_PUBLIC_SERVER_URL` to the Laravel server URL. The frontend and API must use compatible cookie domains so the Laravel session cookie is sent to Next.js, and the frontend origin must be listed in `SANCTUM_STATEFUL_DOMAINS`. If Laravel's `SESSION_COOKIE` is not the default `laravel-session`, set the server-side `LARAVEL_SESSION_COOKIE` environment variable to the same name. When the authentication API cannot be reached or returns an unexpected response, guarded routes return 503 instead of treating the user as logged out.

## API validation errors

Use `handleApiValidationErrors` in a React Hook Form submission or mutation error handler. Pass the caught error, the form's `setError`, and the field paths that the API is allowed to associate with this form:

```tsx
handleApiValidationErrors(error, setError, ["name", "email"])
```

Import it from `@/lib/handle-api-validation-errors`. For a 422 response, it assigns validation messages to matching fields and shows general or unrecognized errors with Sonner. Other errors also produce a Sonner message. Pass an optional fourth argument to customize that message.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```
