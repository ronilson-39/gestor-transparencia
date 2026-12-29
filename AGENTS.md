# Project rules

- The phone app lives in `expo/` and uses Expo Router, TypeScript and NativeWind so one native codebase serves iPhone and Android.
- The 26 modules are configuration-driven; generic detail, filtering, exports and trace logic read `expo/lib/data/modulos.gen.ts` rather than one implementation per module.
- Before every correction, improvement or new feature, create a GitHub Issue. Deliver through a Pull Request that references the Issue. This applies to every agent and model. If GitHub is not connected or no repository is identified, record the blocker and do not claim an Issue or PR was created.
- Follow `github.com/kylezantos/design-motion-principles` for UI motion. Respect the system's reduced-motion preference; functional status stays understandable without animation.
