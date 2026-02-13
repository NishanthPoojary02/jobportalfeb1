interface ContextHeaderProps {
  headline: string;
  subtext?: string;
}

const ContextHeader = ({ headline, subtext }: ContextHeaderProps) => {
  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        {headline}
      </h1>
      {subtext && (
        <p className="mt-space-2 text-base text-muted-foreground prose-container">
          {subtext}
        </p>
      )}
    </section>
  );
};

export default ContextHeader;
