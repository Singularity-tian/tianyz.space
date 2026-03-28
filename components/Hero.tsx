import SocialIcons from "./SocialIcons";

export default function Hero() {
  return (
    <section className="max-w-3xl mx-auto px-6 pt-16 pb-14">
      <div className="max-w-[560px]">
        <h1 className="font-serif text-[28px] leading-[1.35] font-normal text-text">
          I build, operate, and monitor AI&nbsp;agents. 👋
        </h1>

        <div className="mt-6 font-mono text-xs text-text-muted leading-[1.9]">
          <p>
            Hi, I am Tian, currently graduating from University of Waterloo with a degree in Computer Science. 
            <br />
            I am now exploring and building projects and businesses related to AI agents.
          </p>
        </div>

        <div className="mt-6">
          <SocialIcons size={16} />
        </div>
      </div>
    </section>
  );
}
