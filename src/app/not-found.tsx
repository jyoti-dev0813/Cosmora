import { MagneticButton } from "@/components/ui/MagneticButton"
import { Kicker } from "@/components/ui/Kicker"

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-6 pt-24 text-center">
      <div>
        <Kicker>Signal lost</Kicker>
        <h1 className="mt-4 font-display text-5xl text-paper">This coordinate is empty.</h1>
        <p className="mx-auto mt-4 max-w-md text-mist">The page is outside the catalog. The observatory is still on the home sky.</p>
        <div className="mt-8 flex justify-center">
          <MagneticButton href="/">Return home</MagneticButton>
        </div>
      </div>
    </section>
  )
}
