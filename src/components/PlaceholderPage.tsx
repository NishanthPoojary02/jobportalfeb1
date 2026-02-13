interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage = ({ title }: PlaceholderPageProps) => {
  return (
    <section className="px-space-4 pt-space-5 pb-space-4">
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mt-space-2 text-base text-muted-foreground">
        This section will be built in the next step.
      </p>
    </section>
  );
};

export default PlaceholderPage;
