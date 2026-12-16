import Image from "next/image";
import { GroupPager } from "../../../components/group-pager/GroupPager";

export const generateMetadata = () => ({
  title: "John Doll | MomentumAI",
  description: "John Doll’s platform engineering experience at MomentumAI.",
});

export default function MomentumAIPage() {
  return (
    <div className="flex flex-1 justify-center p-6 md:p-10">
      <GroupPager group="experience" current="/experience/momentumai" />
      <article className="w-full max-w-6xl space-y-8">
        <header className="space-y-3 text-center">
          <h1 className="text-3xl font-bold md:text-4xl">MomentumAI</h1>
          <p className="text-lg">Senior Platform Engineer</p>
          <a
            href="https://wearemomentum.ai/"
            target="_blank"
            rel="noreferrer"
            title="Visit MomentumAI website"
            className="inline-flex justify-center transition-opacity hover:opacity-80"
          >
            <Image
              src="/experience/momentumai/momentumai.png"
              alt="MomentumAI logo"
              width={348}
              height={49}
              className="h-auto w-full max-w-64 object-contain brightness-0 invert"
              priority
            />
          </a>
        </header>
        <section className="space-y-5 text-base leading-8 md:text-lg">
          <p>I just started with MomentumAI in December 2026 as a Senior Platform Engineer!
            MomentumAI is a startup of roughly 50 employees that provides platform engineering solutions in the public and private sector.
          </p>
        </section>
      </article>
    </div>
  );
}