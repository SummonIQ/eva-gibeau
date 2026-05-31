import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <>
      <Header />

      <div className="min-h-screen flex flex-col gap-y-3 items-center justify-center">
        <h1 className="text-lg text-center max-w-md italic font-bold text-foreground/50">
          Eva Gibeau helps ambitious individuals create clarity, confidence, and
          lasting transformation.
        </h1>
        <Separator
          className="w-24 bg-rose-500/15 my-0"
          orientation="horizontal"
        />

        <p className="text-sm text-rose-500/55 font-bold italic">
          Coming soon...
        </p>
      </div>

      {/* <Footer /> */}
    </>
  );
}
