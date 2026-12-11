type Props = {
  label: string;
  title: string;
  description: string;
  index: string;
  id?: string;
};

const SectionHeader = ({ label, title, description, index, id }: Props) => (
  <div className="mb-14">
    <h2 className="section-heading" id={id}>
      {label}
    </h2>
    <div className="flex items-end gap-6">
      <h3 className="section-subheading">{title}</h3>
      <div className="mb-3 hidden h-px flex-1 bg-line md:block" />
      <span className="mb-3 hidden font-mono text-muted md:block">{index}</span>
    </div>
    <p className="section-description">{description}</p>
  </div>
);

export default SectionHeader;
