import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ScopeAndLifetime = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/fixturesAndScope/scopeAndLifetime';

  return (
    <>
      <PageLayout>
        <PageTitle title="Scope & Lifetime" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ScopeAndLifetime;
