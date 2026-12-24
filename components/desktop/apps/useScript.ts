import { useCallback, useEffect, useRef } from "react";

/** wait() for scripted demos: resolves false once the window has closed or the demo was reset, so the script can stop. */
export function useScript() {
  const run = useRef(0);
  const reset = useCallback(() => { run.current++; }, []);
  useEffect(() => reset, [reset]);
  const wait = useCallback((ms: number) => {
    const started = run.current;
    return new Promise<boolean>((done) => setTimeout(() => done(run.current === started), ms));
  }, []);
  return { wait, reset };
}
