import { PageHeader } from "@/components/page-header";

type ModulePlaceholderProps = {
  title: string;
  description: string;
};

export function ModulePlaceholder({
  title,
  description,
}: ModulePlaceholderProps) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <section className="empty-state" aria-labelledby="empty-state-title">
        <div>
          <div className="empty-state-mark" aria-hidden="true" />
          <h2 className="empty-state-title" id="empty-state-title">
            Module foundation
          </h2>
          <p className="empty-state-copy">
            此模块的产品框架已经就绪，具体功能将在后续阶段逐步建立。
          </p>
        </div>
      </section>
    </>
  );
}
