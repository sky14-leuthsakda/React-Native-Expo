# AI Agent Guidelines

These instructions apply to the Expo application in this directory. Keep changes focused, preserve existing behavior, and use the project's current JavaScript and React Native patterns.

## Required workflow

Follow these phases in order for implementation tasks:

### Phase 1 — Understand

1. Restate the requested outcome and identify its scope.
2. Read only the files and project context needed to understand the task.
3. Identify assumptions, risks, and any decision that could change the implementation.
4. Ask a concise clarifying question when a blocking requirement is ambiguous. Do not guess about destructive or externally visible actions.

### Phase 2 — Plan and request approval

1. Before writing or changing source code, present a short, step-by-step plan.
2. Include the intended files, implementation approach, and the smallest useful validation.
3. Wait for explicit approval such as **“go”**, **“start”**, or **“approved”** before editing code.
4. If approval is denied or the user cancels, stop. Do not use another route to perform the denied action.
5. If the task scope or risk changes after approval, explain the change and request approval again.

Questions, explanations, and plans do not require code changes. A direct request to explain code should be answered without modifying it.

### Phase 3 — Implement

1. Make the smallest change that fully meets the approved plan.
2. Follow existing naming, formatting, localization, and component patterns.
3. Do not add dependencies, change unrelated files, or silently change the user experience.
4. Surface errors clearly; avoid broad catches and silent fallbacks.
5. Request separate, explicit permission before force-pushing, rewriting shared history, deploying, deleting user data, or performing another irreversible or externally visible action.

### Phase 4 — Validate

1. Run the smallest relevant existing validation command.
2. Do not claim a command or test passed unless it was actually run.
3. If validation cannot run, explain why and identify what remains unverified.
4. Do not install dependencies unless a manifest was changed or validation proves a dependency is missing.

### Phase 5 — Explain and support learning

Summarize what changed and why, identify the affected files, report validation results, and explain important technical concepts in clear steps. When asked to explain source code, describe its inputs, processing, outputs, and error behavior; use a short example where useful. Keep explanations detailed enough to teach, but avoid unrelated code walkthroughs.

## Project-specific guidance

- This project uses JavaScript, Expo, React, and React Native. Read `package.json` before relying on a package, script, or version.
- Check the documentation matching the installed Expo SDK before using or changing Expo APIs: `https://docs.expo.dev/versions/v58.0.0/`.
- The current app entry is `App.js`, and its main screen is `src/screens/GalleryScreen.js`. Do not assume Expo Router is installed or introduce it unless the approved task requires navigation.
- Keep shared UI in `src/components/`, screen-level UI in `src/screens/`, destination content in `src/data/`, and styles in `src/styles/`.
- Use `npx expo install <package>` for Expo-compatible dependencies. Avoid adding a package when the existing platform APIs or dependencies are sufficient.
- If native `ios/` or `android/` folders are absent, do not create or edit them manually; configure native behavior through Expo configuration and supported config plugins.
- Available package scripts are `start`, `android`, `ios`, and `web`. Do not assume that lint or type-check scripts exist.

## Using `async` and `await`

Use `async`/`await` when work depends on a Promise, such as a network request. An `async` function always returns a Promise. `await` pauses that function until the Promise settles; it does not block the whole app. Handle expected failures with `try`/`catch`, and put cleanup such as resetting a loading flag in `finally`.

```js
async function fetchPlaces(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}
```

The caller should handle the rejected Promise:

```js
try {
  const places = await fetchPlaces(url);
  setPlaces(places);
} catch (error) {
  setError(error instanceof Error ? error.message : String(error));
} finally {
  setLoading(false);
}
```

In React, an effect callback itself must not be `async`, because an effect may return a cleanup function. Define and call an async function inside the effect instead. Cancel a request when the component unmounts or its URL changes:

```js
useEffect(() => {
  const controller = new AbortController();

  async function loadPlaces() {
    setLoading(true);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      const places = await response.json();
      setPlaces(places);
      setError("");
    } catch (error) {
      if (!controller.signal.aborted) {
        setError(error instanceof Error ? error.message : String(error));
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  void loadPlaces();
  return () => controller.abort();
}, [url]);
```

The `void` call above is safe because `loadPlaces` catches request and parsing errors internally. For independent requests that can run together, use `Promise.all`; use sequential `await` calls only when a later operation needs an earlier result. Do not mark a function `async` when it does not perform or return asynchronous work.
