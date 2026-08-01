import { XPBar } from "@/components/xp-bar";
import { age } from "@/data";

export function HeroSection({ now }: { now: number }) {
  return (
    <section className="max-w-3xl w-full mx-auto px-4">
      <div className="space-y-4">
        <div className="leading-tight">
          <h1 className="text-3xl font-medium">Heaven Aldrico</h1>
          <p className="text-sm text-muted-foreground">
            I build things, watch movies, and listen to music
          </p>
        </div>
        <div>
          <ul>
            <li>
              <XPBar {...age} now={now} />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
